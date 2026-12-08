import { create } from "zustand";

import { WINDOW_CONFIG } from "@/components/desktop/config/window-config";
import type {
  WindowId,
  DesktopWindowState,
  WindowPosition,
  WindowSize,
} from "@/components/desktop/config/desktop-types";
import { BlogPost } from "@/lib/blog/types";

/* Position and size together, used by resizing */
export type WindowFrame = WindowPosition & WindowSize;

interface DesktopState {
  isDeveloperMode: boolean;
  windows: Record<WindowId, DesktopWindowState>;
  activeWindow: WindowId | null;
  topZIndex: number;

  enterDeveloperMode: () => void;
  exitDeveloperMode: () => void;

  openWindow: (id: WindowId) => void;
  closeWindow: (id: WindowId) => void;
  minimizeWindow: (id: WindowId) => void;
  restoreWindow: (id: WindowId) => void;
  maximizeWindow: (id: WindowId) => void;
  focusWindow: (id: WindowId) => void;
  resizeWindow: (id: WindowId, frame: WindowFrame) => void;

  updatePosition: (id: WindowId, position: WindowPosition) => void;
  updateSize: (id: WindowId, size: WindowSize) => void;

  // Blogs
  blogs: BlogPost[];
  setBlogs: (blogs: BlogPost[]) => void;
}

function createInitialWindows(): Record<WindowId, DesktopWindowState> {
  return Object.fromEntries(
    Object.entries(WINDOW_CONFIG).map(([id, config]) => [
      id,
      {
        id: id as WindowId,
        isOpen: false,
        isMinimized: false,
        isMaximized: false,
        zIndex: 1,
        position: config.defaultPosition,
        previousPosition: config.defaultPosition,
        size: config.defaultSize,
        previousSize: config.defaultSize,
      },
    ]),
  ) as Record<WindowId, DesktopWindowState>;
}

export const useDesktopStore = create<DesktopState>((set, get) => ({
  isDeveloperMode: false,
  windows: createInitialWindows(),
  activeWindow: null,
  topZIndex: 10,
  blogs: [],
  setBlogs: (blogs) => set({ blogs }),

  enterDeveloperMode: () => {
    set({
      isDeveloperMode: true,
      windows: {
        ...createInitialWindows(),
        about: {
          ...createInitialWindows().about,
          isOpen: true,
          zIndex: 11,
        },
      },
      activeWindow: "about",
      topZIndex: 11,
    });
  },

  exitDeveloperMode: () => {
    set({
      isDeveloperMode: false,
      windows: createInitialWindows(),
      activeWindow: null,
      topZIndex: 10,
    });
  },

  openWindow: (id) => {
    const state = get();
    const nextZIndex = state.topZIndex + 1;

    set({
      topZIndex: nextZIndex,
      activeWindow: id,
      windows: {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          isOpen: true,
          isMinimized: false,
          zIndex: nextZIndex,
        },
      },
    });
  },

  closeWindow: (id) => {
    set((state) => {
      const windows = {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          isOpen: false,
          isMinimized: false,
        },
      };

      const nextActive = Object.values(windows)
        .filter((window) => window.isOpen && !window.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex)[0];

      return {
        windows,
        activeWindow: nextActive?.id ?? null,
      };
    });
  },

  minimizeWindow: (id) => {
    set((state) => {
      const windows = {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          isMinimized: true,
        },
      };

      const nextActive = Object.values(windows)
        .filter((window) => window.isOpen && !window.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex)[0];

      return {
        windows,
        activeWindow: nextActive?.id ?? null,
      };
    });
  },

  restoreWindow: (id) => get().openWindow(id),

  focusWindow: (id) => {
    const state = get();
    const window = state.windows[id];

    if (!window.isOpen || window.isMinimized) return;

    if (state.activeWindow === id) return;

    const nextZIndex = state.topZIndex + 1;

    set({
      topZIndex: nextZIndex,
      activeWindow: id,
      windows: {
        ...state.windows,
        [id]: {
          ...window,
          zIndex: nextZIndex,
        },
      },
    });
  },

  maximizeWindow: (id) => {
    set((state) => {
      const window = state.windows[id];

      if (window.isMaximized) {
        return {
          windows: {
            ...state.windows,
            [id]: {
              ...window,
              isMaximized: false,
              position: window.previousPosition,
              size: window.previousSize,
            },
          },
        };
      }

      return {
        windows: {
          ...state.windows,
          [id]: {
            ...window,
            isMaximized: true,
            previousPosition: window.position,
            previousSize: window.size,
          },
        },
      };
    });

    get().focusWindow(id);
  },

  updatePosition: (id, position) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: { ...state.windows[id], position },
      },
    })),

  updateSize: (id, size) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: { ...state.windows[id], size },
      },
    })),

  resizeWindow: (id, { x, y, width, height }) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          position: { x, y },
          size: { width, height },
        },
      },
    })),
}));
