"use client";

import { useEffect, useRef, useState } from "react";
import { X, Minus, Square, Copy } from "lucide-react";
import { WindowId } from "./config/desktop-types";
import { useDesktopStore } from "@/store/desktop-store";
import { WINDOW_CONFIG } from "./config/window-config";
import { useShallow } from "zustand/shallow";
import { useDesktopSounds } from "./audio/desktop-audio-provider";

interface DesktopWindowProps {
  id: WindowId;
  children: React.ReactNode;
}

type Edge = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";
type Frame = { x: number; y: number; width: number; height: number };

const TITLEBAR_H = 48;
const MIN_W = 360;
const MIN_H = 260;

/* Corners come last so they sit on top of the edges */
const HANDLES: { edge: Edge; className: string }[] = [
  { edge: "n", className: "inset-x-3 -top-1 h-2 cursor-ns-resize" },
  { edge: "s", className: "inset-x-3 -bottom-1 h-2 cursor-ns-resize" },
  { edge: "w", className: "inset-y-3 -left-1 w-2 cursor-ew-resize" },
  { edge: "e", className: "inset-y-3 -right-1 w-2 cursor-ew-resize" },
  { edge: "nw", className: "-left-1 -top-1 h-4 w-4 cursor-nwse-resize" },
  { edge: "ne", className: "-right-1 -top-1 h-4 w-4 cursor-nesw-resize" },
  { edge: "sw", className: "-bottom-1 -left-1 h-4 w-4 cursor-nesw-resize" },
  { edge: "se", className: "-bottom-1 -right-1 h-4 w-4 cursor-nwse-resize" },
];

/* If max < min, desktop never produces a negative size */
const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), Math.max(min, max));

export function DesktopWindow({ id, children }: DesktopWindowProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const dragOffset = useRef({ x: 0, y: 0 });
  const isDragging = useRef(false);
  const resizeState = useRef<{
    edge: Edge;
    startX: number;
    startY: number;
    frame: Frame;
  } | null>(null);

  const [interacting, setInteracting] = useState(false);

  const { playSound } = useDesktopSounds();

  const {
    activeWindow,
    focusWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    updatePosition,
    resizeWindow,
  } = useDesktopStore(
    useShallow((s) => ({
      activeWindow: s.activeWindow,
      focusWindow: s.focusWindow,
      closeWindow: s.closeWindow,
      minimizeWindow: s.minimizeWindow,
      maximizeWindow: s.maximizeWindow,
      updatePosition: s.updatePosition,
      resizeWindow: s.resizeWindow,
    })),
  );

  const win = useDesktopStore((state) => state.windows[id]);

  const config = WINDOW_CONFIG[id];
  const Icon = config.icon;
  const isActive = activeWindow === id;
  const isTerminal = id === "terminal";

  /* Keep the window inside the desktop: on open, on restore, and when the
     browser is resized. Does nothing when the frame already fits. */
  useEffect(() => {
    const fit = () => {
      const desktop = document.getElementById("developer-desktop");
      const el = sectionRef.current;
      if (!desktop || !el || win.isMaximized || win.isMinimized) return;

      const b = desktop.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      if (r.width === 0) return;

      const width = Math.min(r.width, b.width);
      const height = Math.min(r.height, b.height);
      const x = clamp(r.left - b.left, 0, b.width - width);
      const y = clamp(r.top - b.top, 0, b.height - height);

      const unchanged =
        Math.abs(x - (r.left - b.left)) < 1 &&
        Math.abs(y - (r.top - b.top)) < 1 &&
        Math.abs(width - r.width) < 1 &&
        Math.abs(height - r.height) < 1;

      if (!unchanged) resizeWindow(id, { x, y, width, height });
    };

    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [id, win.isMaximized, win.isMinimized, resizeWindow]);

  /* Minimized windows stay mounted (just hidden) so their state survives */
  if (!win.isOpen) return null;

  /* Dragging */
  const handleDragStart = (event: React.PointerEvent<HTMLDivElement>) => {
    if (win.isMaximized || event.button !== 0) return;

    event.preventDefault();
    focusWindow(id);
    isDragging.current = true;
    setInteracting(true);

    const rect = sectionRef.current!.getBoundingClientRect();
    dragOffset.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleDragMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current || win.isMaximized) return;

    const desktop = document.getElementById("developer-desktop");
    if (!desktop) return;

    const bounds = desktop.getBoundingClientRect();

    // Always keep part of the window on screen, and the title bar reachable.
    const x = clamp(
      event.clientX - bounds.left - dragOffset.current.x,
      0,
      bounds.width - 120,
    );
    const y = clamp(
      event.clientY - bounds.top - dragOffset.current.y,
      0,
      bounds.height - TITLEBAR_H,
    );

    updatePosition(id, { x, y });
  };

  const handleDragEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    isDragging.current = false;
    setInteracting(false);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  /* Resizing */
  const handleResizeStart =
    (edge: Edge) => (event: React.PointerEvent<HTMLDivElement>) => {
      if (win.isMaximized || event.button !== 0) return;

      const desktop = document.getElementById("developer-desktop");
      const el = sectionRef.current;
      if (!desktop || !el) return;

      event.preventDefault();
      event.stopPropagation();
      focusWindow(id);

      const b = desktop.getBoundingClientRect();
      const r = el.getBoundingClientRect();

      resizeState.current = {
        edge,
        startX: event.clientX,
        startY: event.clientY,
        frame: {
          x: r.left - b.left,
          y: r.top - b.top,
          width: r.width,
          height: r.height,
        },
      };

      setInteracting(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    };

  const handleResizeMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = resizeState.current;
    const desktop = document.getElementById("developer-desktop");
    if (!state || !desktop) return;

    const bounds = desktop.getBoundingClientRect();
    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    const { x: fx, y: fy, width: fw, height: fh } = state.frame;

    const minW = Math.min(MIN_W, bounds.width);
    const minH = Math.min(MIN_H, bounds.height);

    let { x, y, width, height } = state.frame;

    // East / south: grow toward the edge of the desktop
    if (state.edge.includes("e"))
      width = clamp(fw + dx, minW, bounds.width - fx);
    if (state.edge.includes("s"))
      height = clamp(fh + dy, minH, bounds.height - fy);

    // West / north: the opposite edge stays fixed, so position moves too
    if (state.edge.includes("w")) {
      x = clamp(fx + dx, 0, fx + fw - minW);
      width = fx + fw - x;
    }
    if (state.edge.includes("n")) {
      y = clamp(fy + dy, 0, fy + fh - minH);
      height = fy + fh - y;
    }

    resizeWindow(id, { x, y, width, height });
  };

  const handleResizeEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    resizeState.current = null;
    setInteracting(false);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <section
      ref={sectionRef}
      onPointerDown={() => focusWindow(id)}
      aria-label={config.title}
      data-active={isActive}
      data-window={id}
      style={{
        position: "absolute",
        display: win.isMinimized ? "none" : undefined,
        left: win.isMaximized ? 0 : win.position.x,
        top: win.isMaximized ? 0 : win.position.y,
        width: win.isMaximized ? "100%" : win.size.width,
        height: win.isMaximized ? "100%" : win.size.height,
        zIndex: win.zIndex,
      }}
      className={`
        window-enter flex flex-col border bg-surface
        transition-[border-color,box-shadow] duration-200
        ${win.isMaximized ? "rounded-none" : "rounded-xl"}
        ${
          isActive
            ? "border-accent/30 shadow-2xl shadow-black/40 ring-1 ring-accent/10"
            : "border-border shadow-xl shadow-black/20"
        }
        max-lg:top-0! max-lg:left-0!
        max-lg:h-full! max-lg:w-full!
        max-lg:rounded-none!
      `}
    >
      {/* Clipping wrapper: the section itself is not clipped, so resize handles can straddle its edge. */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[inherit]">
        {/* Title bar */}
        <div
          onPointerDown={handleDragStart}
          onPointerMove={handleDragMove}
          onPointerUp={handleDragEnd}
          onPointerCancel={handleDragEnd}
          onDoubleClick={() => {
            maximizeWindow(id);
            playSound("maximize");
          }}
          className={`
            flex h-12 shrink-0 touch-none select-none
            items-center justify-between border-b border-border px-3 sm:px-4
            transition-colors duration-200
            ${win.isMaximized ? "cursor-default" : "cursor-grab active:cursor-grabbing"}
            ${isActive ? "bg-background/90" : "bg-background/60"}
          `}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                isActive
                  ? "bg-accent-soft text-accent"
                  : "bg-surface-hover/50 text-muted"
              }`}
            >
              <Icon className="h-4 w-4" />
            </span>

            <span
              className={`truncate text-sm font-medium transition-colors ${
                isActive ? "text-foreground" : "text-muted"
              }`}
            >
              {config.title}
            </span>
          </div>

          {/* stop propagation so clicks never start a drag */}
          <div
            className="flex shrink-0 items-center gap-0.5"
            onPointerDown={(event) => event.stopPropagation()}
            onDoubleClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => {
                minimizeWindow(id);
                playSound("minimize");
              }}
              aria-label="Minimize window"
              title="Minimize"
              className="rounded-md p-2 text-muted outline-none transition hover:bg-surface-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-accent/60"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                maximizeWindow(id);
                playSound("maximize");
              }}
              aria-label={
                win.isMaximized ? "Restore window" : "Maximize window"
              }
              title={win.isMaximized ? "Restore" : "Maximize"}
              className="rounded-md p-2 text-muted outline-none transition hover:bg-surface-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-accent/60 max-lg:hidden"
            >
              {win.isMaximized ? (
                <Copy className="h-3.5 w-3.5" />
              ) : (
                <Square className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                closeWindow(id);
                playSound("close");
              }}
              aria-label="Close window"
              title="Close"
              className="rounded-md p-2 text-muted outline-none transition hover:bg-red-500/15 hover:text-red-400 focus-visible:ring-2 focus-visible:ring-red-400/50"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div
          className={`
            window-scroll min-h-0 flex-1 overflow-auto overscroll-contain
            ${isTerminal ? "bg-(--terminal-inset)" : ""}
            ${interacting ? "pointer-events-none select-none" : ""}
          `}
        >
          {children}
        </div>
      </div>

      {/* Resize handles: hidden when maximized and on small screens */}
      {!win.isMaximized &&
        HANDLES.map(({ edge, className }) => (
          <div
            key={edge}
            aria-hidden="true"
            onPointerDown={handleResizeStart(edge)}
            onPointerMove={handleResizeMove}
            onPointerUp={handleResizeEnd}
            onPointerCancel={handleResizeEnd}
            className={`absolute z-20 touch-none max-lg:hidden ${className}`}
          />
        ))}
    </section>
  );
}
