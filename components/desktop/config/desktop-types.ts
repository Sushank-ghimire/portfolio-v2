export type WindowId =
  | "about"
  | "projects"
  | "experience"
  | "terminal"
  | "contact"
  | "settings";

export interface WindowPosition {
  x: number;
  y: number;
}

export interface WindowSize {
  width: number;
  height: number;
}

export interface DesktopWindowState {
  id: WindowId;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: WindowPosition;
  previousPosition: WindowPosition;
  size: WindowSize;
  previousSize: WindowSize;
}
