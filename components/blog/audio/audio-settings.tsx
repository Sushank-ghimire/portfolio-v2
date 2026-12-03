type AudioSettingsProps = {
  voices: SpeechSynthesisVoice[];
  voiceURI: string;
  onVoiceChange: (uri: string) => void;
};

const voiceLabel = (v: SpeechSynthesisVoice) =>
  `${v.name.replace(/^Microsoft |^Google /, "")} · ${v.lang}${v.localService ? "" : " · online"}`;

export function AudioSettings({
  voices,
  voiceURI,
  onVoiceChange,
}: AudioSettingsProps) {
  if (voices.length < 2) return null;

  return (
    <div className="px-1">
      <label className="flex items-center gap-2 text-xs text-blog-meta">
        <span className="shrink-0">Voice</span>
        <select
          value={voiceURI}
          onChange={(e) => onVoiceChange(e.target.value)}
          className="min-w-0 flex-1 rounded-md border border-blog-divider bg-surface px-2 py-1.5 text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
        >
          {voices.map((v) => (
            <option key={v.voiceURI} value={v.voiceURI}>
              {voiceLabel(v)}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
