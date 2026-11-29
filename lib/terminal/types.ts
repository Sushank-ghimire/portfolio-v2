import { WindowId } from "@/components/desktop/config/desktop-types";
import type { ReactNode } from "react";

export type TerminalEntry = {
  id: number;
  command: string;
  output?: ReactNode;
  isError?: boolean;
  welcome?: boolean;
};

export type CommandResult = { output: ReactNode; error?: boolean } | void;

export type TerminalContext = {
  args: string[];
  argument: string;
  history: string[];
  run: (command: string) => void;
  clear: () => void;
  openWindow: (id: WindowId) => void;
  closeWindow: (id: WindowId) => void;
  exitDeveloperMode: () => void;
};

export type TerminalCommand = {
  description: string;
  usage?: string;
  aliases?: string[];
  hidden?: boolean;
  run: (ctx: TerminalContext) => CommandResult;
};
