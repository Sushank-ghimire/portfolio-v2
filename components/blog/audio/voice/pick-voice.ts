export const VOICE_KEY = "listen-voice";

/* bad voices and robotic engines that should never be a default */
export const BAD_VOICES =
  /espeak|compact|albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|junior|organ|princess|ralph|trinoids|whisper|zarvox|fred|superstar/i;

export function scoreVoice(v: SpeechSynthesisVoice): number {
  const name = v.name.toLowerCase();
  let score = 0;

  if (BAD_VOICES.test(name)) score -= 100;
  if (/natural|neural|premium|enhanced/.test(name)) score += 50;
  if (/google/.test(name)) score += 20;
  if (
    /samantha|ava|zoe|daniel|karen|serena|aria|jenny|guy|libby|sonia/.test(name)
  )
    score += 15;
  if (/en-us|en-gb/i.test(v.lang)) score += 5;
  if (v.default) score += 2;

  return score;
}

/* Voices in the page language */
export function getUsableVoices(
  voices: SpeechSynthesisVoice[],
): SpeechSynthesisVoice[] {
  const lang = (document.documentElement.lang || "en")
    .toLowerCase()
    .slice(0, 2);
  return voices
    .filter((v) => v.lang.toLowerCase().startsWith(lang))
    .sort((a, b) => scoreVoice(b) - scoreVoice(a));
}

export const voiceLabel = (v: SpeechSynthesisVoice) =>
  `${v.name.replace(/^Microsoft |^Google /, "")} · ${v.lang}${v.localService ? "" : " · online"}`;
