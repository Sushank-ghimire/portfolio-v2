import { WindowId } from "@/components/desktop/config/desktop-types";
import { WINDOW_CONFIG } from "@/components/desktop/config/window-config";
import { projects } from "@/constants/portfolio";
import { TerminalCommand } from "./types";

export const APP_IDS = Object.keys(WINDOW_CONFIG) as WindowId[];
export const PROMPT = "sushank@portfolio:~$";
export const EMAIL = "contact@ghimiresushank.com.np";
export const GITHUB = "https://github.com/Sushank-ghimire";
export const pad = (value: number) => String(value).padStart(2, "0");

export function findProject(query: string) {
  const index = Number(query);
  if (Number.isInteger(index) && index >= 1 && index <= projects.length) {
    return projects[index - 1];
  }

  const normalizedQuery = query.toLowerCase();
  return projects.find((project) =>
    project.title.toLowerCase().includes(normalizedQuery),
  );
}

export function createCommandLookup(commands: Record<string, TerminalCommand>) {
  const lookup: Record<string, string> = {};

  Object.entries(commands).forEach(([name, command]) => {
    lookup[name] = name;
    command.aliases?.forEach((alias) => {
      lookup[alias] = name;
    });
  });

  return lookup;
}

export function getCompletableCommands(
  commands: Record<string, TerminalCommand>,
) {
  return Object.keys(commands).filter((name) => !commands[name].hidden);
}

export function commonPrefix(words: string[]) {
  if (!words.length) return "";

  return words.reduce((prefix, word) => {
    let index = 0;
    while (index < prefix.length && prefix[index] === word[index]) index++;
    return prefix.slice(0, index);
  });
}
