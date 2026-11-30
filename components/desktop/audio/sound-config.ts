export const DESKTOP_SOUNDS = {
  open: "/sounds/window-open.wav",
  close: "/sounds/window-close.wav",
  minimize: "/sounds/window-minimize.wav",
  restore: "/sounds/window-restore.wav",
  maximize: "/sounds/window-maximize.wav",
  notification: "/sounds/notification.wav",
  click: "/sounds/click.wav",
} as const;

export type DesktopSound = keyof typeof DESKTOP_SOUNDS;
