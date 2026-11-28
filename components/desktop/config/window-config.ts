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
    defaultSize: { width: 680, height: 480 },
    minSize: { width: 360, height: 300 },
    defaultPosition: { x: 100, y: 70 },
  },
  projects: {
    id: "projects",
    title: "Projects",
    description: "Things I've built",
    icon: FolderKanban,
    defaultSize: { width: 780, height: 540 },
    minSize: { width: 380, height: 320 },
    defaultPosition: { x: 180, y: 100 },
  },
  experience: {
    id: "experience",
    title: "Experience",
    description: "My professional journey",
    icon: BriefcaseBusiness,
    defaultSize: { width: 680, height: 500 },
    minSize: { width: 360, height: 320 },
    defaultPosition: { x: 220, y: 120 },
  },
  terminal: {
    id: "terminal",
    title: "Terminal",
    description: "Explore through commands",
    icon: Terminal,
    defaultSize: { width: 620, height: 400 },
    minSize: { width: 360, height: 260 },
    defaultPosition: { x: 260, y: 150 },
  },
  contact: {
    id: "contact",
    title: "Contact",
    description: "Let's get in touch",
    icon: Mail,
    defaultSize: { width: 520, height: 460 },
    minSize: { width: 340, height: 320 },
    defaultPosition: { x: 300, y: 100 },
  },
  settings: {
    id: "settings",
    title: "Settings",
    description: "Desktop preferences",
    icon: Settings2,
    defaultSize: { width: 500, height: 420 },
    minSize: { width: 340, height: 300 },
    defaultPosition: { x: 340, y: 130 },
  },
};
