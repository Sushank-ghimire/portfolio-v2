"use client";

import { useArticleSpeech } from "@/hooks/blog/use-article-speech";
import { AudioTrigger } from "./audio/audio-trigger";
import { AudioError } from "./audio/audio-error";
import { AudioPlayer } from "./audio/audio-player";
import { AudioControls } from "./audio/audio-controls";
import { AudioProgress } from "./audio/audio-progress";
import { AudioSettings } from "./audio/audio-settings";

interface ListenButtonProps {
  targetId: string;
}

export function ListenButton({ targetId }: ListenButtonProps) {
  const {
    supported,
    status,
    position,
    voices,
    voiceURI,
    rate,
    error,
    start,
    pause,
    resume,
    finish,
    cycleRate,
    changeVoice,
    dismissError,
  } = useArticleSpeech({ targetId });

  if (!supported) return null;

  if (status === "idle") {
    return (
      <div className="mt-7 space-y-3">
        <AudioTrigger onClick={start} hasError={Boolean(error)} />
        {error && <AudioError message={error} onDismiss={dismissError} />}
      </div>
    );
  }

  const percent = position.total
    ? ((position.index + 1) / position.total) * 100
    : 0;

  return (
    <AudioPlayer>
      <AudioControls
        playing={status === "playing"}
        rate={rate}
        current={position.index + 1}
        total={position.total}
        onToggle={status === "playing" ? pause : resume}
        onStop={finish}
        onRateChange={cycleRate}
      />

      <AudioSettings
        voices={voices}
        voiceURI={voiceURI}
        onVoiceChange={changeVoice}
      />

      <AudioProgress percent={percent} />
    </AudioPlayer>
  );
}
