export function TerminalHeader() {
  return (
    <div className="flex shrink-0 items-center gap-2 border-b border-border px-4 py-2 text-[10px] text-muted-foreground">
      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
      <span>sushank@portfolio: ~</span>
      <span className="ml-auto hidden sm:inline">
        Tab complete · ↑↓ history · Ctrl+L clear
      </span>
      <span className="ml-auto sm:hidden">bash</span>
    </div>
  );
}
