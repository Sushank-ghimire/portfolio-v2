export const RATES = [1, 1.25, 1.5, 0.85];

export const MAX_CHUNK = 200; // Chrome silently stops long utterances, keep them short

export const START_TIMEOUT = 4000; // if no sound starts within this time, report an error

export type SpeechStatus = "idle" | "playing" | "paused";

export const ERROR_MESSAGES: Record<string, string> = {
  "not-allowed":
    "Your browser blocked audio. Click the button again to allow it.",
  "synthesis-failed":
    "The speech engine failed to read this text. Try another browser.",
  "synthesis-unavailable": "This browser has no speech engine available.",
  "language-unavailable":
    "No voice is installed for this language on your device.",
  "voice-unavailable": "The selected voice isn't available on your device.",
  "audio-busy": "Audio is busy. Close other apps that use sound and try again.",
  "audio-hardware": "No audio output found. Check your speakers or headphones.",
  network:
    "A voice couldn't load. Check your connection or try another browser.",
  "text-too-long": "This section is too long to read aloud.",
  "invalid-argument": "The speech request was invalid. Try again.",
};

export const errorMessage = (code: string) =>
  ERROR_MESSAGES[code] ?? `Speech failed (${code}). Try another browser.`;
