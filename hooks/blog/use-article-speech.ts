"use client";

import {
  errorMessage,
  RATES,
  SpeechStatus,
  START_TIMEOUT,
} from "@/components/blog/audio/voice/constants";
import {
  getUsableVoices,
  VOICE_KEY,
} from "@/components/blog/audio/voice/pick-voice";
import { Chunk, collectChunks } from "@/components/blog/audio/voice/utils";
import { useEffect, useRef, useState } from "react";

interface UseArticleSpeechOptions {
  targetId: string;
}

export function useArticleSpeech({ targetId }: UseArticleSpeechOptions) {
  const [supported, setSupported] = useState(false);
  const [status, setStatus] = useState<SpeechStatus>("idle");
  const [position, setPosition] = useState({ index: 0, total: 0 });
  const [rateIndex, setRateIndex] = useState(0);
  const [error, setError] = useState("");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceURI, setVoiceURI] = useState("");

  const chunksRef = useRef<Chunk[]>([]);
  const indexRef = useRef(0);
  const sessionRef = useRef(0);

  const rateRef = useRef(RATES[0]);
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const useDefaultVoiceRef = useRef(false);

  const activeElRef = useRef<HTMLElement | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const watchdogRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  const clearWatchdog = () => {
    if (watchdogRef.current !== undefined) {
      clearTimeout(watchdogRef.current);
      watchdogRef.current = undefined;
    }
  };

  /*
   * Feature detection and voice loading.
   * Voices may arrive asynchronously, so listen for voiceschanged.
   */
  useEffect(() => {
    if (!("speechSynthesis" in window)) return;

    setSupported(true);

    const loadVoices = () => {
      const list = getUsableVoices(window.speechSynthesis.getVoices());

      setVoices(list);

      if (useDefaultVoiceRef.current) return;

      let saved: string | null = null;

      try {
        saved = localStorage.getItem(VOICE_KEY);
      } catch {
        // localStorage may be unavailable.
      }

      // Keep current choice, then saved choice, then best-ranked voice.
      const chosen =
        list.find((voice) => voice.voiceURI === voiceRef.current?.voiceURI) ??
        list.find((voice) => voice.voiceURI === saved) ??
        list[0] ??
        null;

      voiceRef.current = chosen;
      setVoiceURI(chosen?.voiceURI ?? "");
    };

    loadVoices();

    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);

    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", loadVoices);
    };
  }, []);

  /*
   * Stop speech when navigating away or unmounting.
   */
  useEffect(() => {
    const stopSpeech = () => {
      window.speechSynthesis?.cancel();
    };

    window.addEventListener("pagehide", stopSpeech);

    return () => {
      window.removeEventListener("pagehide", stopSpeech);

      sessionRef.current++;
      clearTimeout(watchdogRef.current);
      stopSpeech();

      activeElRef.current?.classList.remove("tts-active");
      activeElRef.current = null;
    };
  }, []);

  /*
   * Highlight the current article element and scroll it into view
   * only when it is outside the visible area.
   */
  const highlight = (el: HTMLElement) => {
    if (activeElRef.current === el) return;

    activeElRef.current?.classList.remove("tts-active");

    el.classList.add("tts-active");
    activeElRef.current = el;

    const rect = el.getBoundingClientRect();

    if (rect.top < 80 || rect.bottom > window.innerHeight - 100) {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      el.scrollIntoView({
        block: "center",
        behavior: reduceMotion ? "auto" : "smooth",
      });
    }
  };

  /*
   * Stop playback and return to idle.
   * The error is intentionally preserved.
   */
  const finish = () => {
    sessionRef.current++;
    clearWatchdog();

    window.speechSynthesis.cancel();

    activeElRef.current?.classList.remove("tts-active");
    activeElRef.current = null;

    indexRef.current = 0;
    setStatus("idle");
  };

  const fail = (message: string) => {
    setError(message);
    finish();
  };

  /*
   * Speak from a specific chunk.
   * Session IDs prevent callbacks from cancelled utterances
   * from affecting the current playback.
   */
  const speakFrom = (index: number) => {
    const synth = window.speechSynthesis;
    const chunks = chunksRef.current;
    const session = ++sessionRef.current;

    clearWatchdog();

    synth.cancel();
    synth.resume();

    if (index >= chunks.length) {
      finish();
      return;
    }

    indexRef.current = index;

    setPosition({
      index,
      total: chunks.length,
    });

    highlight(chunks[index].el);

    const utterance = new SpeechSynthesisUtterance(chunks[index].text);

    utterance.rate = rateRef.current;

    if (voiceRef.current) {
      utterance.voice = voiceRef.current;
      utterance.lang = voiceRef.current.lang;
    }

    utterance.onstart = () => {
      if (session === sessionRef.current) {
        clearWatchdog();
      }
    };

    utterance.onend = () => {
      if (session === sessionRef.current) {
        speakFrom(index + 1);
      }
    };

    utterance.onerror = (event) => {
      if (session !== sessionRef.current) return;

      if (event.error === "canceled" || event.error === "interrupted") {
        return;
      }

      // If the selected voice fails, retry once with the browser default.
      if (voiceRef.current && !useDefaultVoiceRef.current) {
        useDefaultVoiceRef.current = true;
        voiceRef.current = null;

        speakFrom(index);
        return;
      }

      fail(errorMessage(event.error));
    };

    // Keep a reference so Chrome does not garbage-collect the utterance.
    utteranceRef.current = utterance;

    // Some browsers drop speak() immediately after cancel().
    setTimeout(() => {
      if (session !== sessionRef.current) return;

      synth.speak(utterance);

      watchdogRef.current = setTimeout(() => {
        if (session !== sessionRef.current) return;

        const noVoices = synth.getVoices().length === 0;

        fail(
          noVoices
            ? "No speech voices are available in this browser. Try Chrome, Edge or Safari."
            : "Speech didn't start. Check your volume, or try another browser.",
        );
      }, START_TIMEOUT);
    }, 60);
  };

  /*
   * Start reading the article from the beginning.
   */
  const start = () => {
    setError("");

    const root =
      document.getElementById(targetId) ??
      document.querySelector<HTMLElement>(".blog-prose");

    if (!root) {
      setError("Couldn't find the article text on this page.");
      return;
    }

    const chunks = collectChunks(root);

    if (chunks.length === 0) {
      setError("This article has no readable text.");
      return;
    }

    chunksRef.current = chunks;

    setStatus("playing");
    speakFrom(0);
  };

  /*
   * Pause by cancelling the current utterance and remembering
   * its chunk index. Native pause() is unreliable on some devices.
   */
  const pause = () => {
    sessionRef.current++;
    clearWatchdog();

    window.speechSynthesis.cancel();

    setStatus("paused");
  };

  /*
   * Resume from the last remembered chunk.
   */
  const resume = () => {
    setStatus("playing");
    speakFrom(indexRef.current);
  };

  /*
   * Cycle through the original playback speeds.
   */
  const cycleRate = () => {
    const next = (rateIndex + 1) % RATES.length;

    setRateIndex(next);
    rateRef.current = RATES[next];

    // Apply the new rate immediately if currently playing.
    if (status === "playing") {
      speakFrom(indexRef.current);
    }
  };

  /*
   * Change the selected voice and persist the preference.
   */
  const changeVoice = (uri: string) => {
    const voice = voices.find((item) => item.voiceURI === uri) ?? null;

    voiceRef.current = voice;
    useDefaultVoiceRef.current = false;

    setVoiceURI(uri);

    try {
      localStorage.setItem(VOICE_KEY, uri);
    } catch {
      // Continue even if localStorage is unavailable.
    }

    if (status === "playing") {
      speakFrom(indexRef.current);
    } else if (status === "idle" && voice) {
      const synth = window.speechSynthesis;

      synth.cancel();

      const sample = new SpeechSynthesisUtterance("This is how I sound.");

      sample.voice = voice;
      sample.lang = voice.lang;
      sample.rate = rateRef.current;

      utteranceRef.current = sample;

      synth.speak(sample);
    }
  };

  const dismissError = () => {
    setError("");
  };

  return {
    supported,
    status,
    position,
    voices,
    voiceURI,
    rate: RATES[rateIndex],
    error,

    start,
    pause,
    resume,
    finish,
    cycleRate,
    changeVoice,
    dismissError,
  };
}
