import {
  UserRound,
  FolderKanban,
  BriefcaseBusiness,
  Terminal,
  Mail,
  Settings2,
} from "lucide-react";

import type { WindowId, WindowSize } from "./desktop-types";

export interface WindowConfig {
  id: WindowId;
  title: string;
  description: string;
  icon: typeof UserRound;
  defaultSize: WindowSize;
  minSize: WindowSize;
  defaultPosition: { x: number; y: number };
}

export const WINDOW_CONFIG: Record<WindowId, WindowConfig> = {
  about: {
    id: "about",
    title: "About Me",
    description: "A little about who I am",
    icon: UserRound,
    defaultSize: { width: 680, height: 500 },
    minSize: { width: 380, height: 320 },
    defaultPosition: { x: 70, y: 50 },
  },
  projects: {
    id: "projects",
    title: "Projects",
    description: "Things I've built",
    icon: FolderKanban,
    defaultSize: { width: 820, height: 560 },
    minSize: { width: 420, height: 340 },
    defaultPosition: { x: 150, y: 80 },
  },
  experience: {
    id: "experience",
    title: "Experience",
    description: "My professional journey",
    icon: BriefcaseBusiness,
    defaultSize: { width: 720, height: 540 },
    minSize: { width: 400, height: 340 },
    defaultPosition: { x: 220, y: 110 },
  },
  terminal: {
    id: "terminal",
    title: "Terminal",
    description: "Explore through commands",
    icon: Terminal,
    defaultSize: { width: 680, height: 440 },
    minSize: { width: 400, height: 280 },
    defaultPosition: { x: 280, y: 140 },
  },
  contact: {
    id: "contact",
    title: "Contact",
    description: "Let's get in touch",
    icon: Mail,
    defaultSize: { width: 560, height: 480 },
    minSize: { width: 360, height: 340 },
    defaultPosition: { x: 340, y: 90 },
  },
  settings: {
    id: "settings",
    title: "Settings",
    description: "Desktop preferences",
    icon: Settings2,
    defaultSize: { width: 520, height: 440 },
    minSize: { width: 360, height: 320 },
    defaultPosition: { x: 390, y: 150 },
  },
};
