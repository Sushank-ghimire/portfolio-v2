import { voiceLabel } from "./voice/pick-voice";

export function VoiceSelect({
  voices,
  value,
  onChange,
}: {
  voices: SpeechSynthesisVoice[];
  value: string;
  onChange: (uri: string) => void;
}) {
  if (voices.length < 2) return null;

  return (
    <label className="flex items-center gap-2 text-xs text-blog-meta">
      <span className="shrink-0">Voice</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-w-0 flex-1 rounded-md border border-blog-divider bg-surface px-2 py-1.5 text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
      >
        {voices.map((v) => (
          <option key={v.voiceURI} value={v.voiceURI}>
            {voiceLabel(v)}
          </option>
        ))}
      </select>
    </label>
  );
}
