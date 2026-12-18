"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { glyphs, hintFor, hintTarget, secret, type Hint } from "./cursor-hints";

function TinyReaper() {
  return (
    <svg className="cursor-reaper" viewBox="0 0 18 16" fill="currentColor" shapeRendering="crispEdges">
      <path d="M5 1h5v1h2v2h1v6h1v3h1v2h-4v-1H9v1H6v-1H4v1H1v-2h1v-3h1V4h1V2h1z" />
      <path fill="var(--bg)" d="M6 5h5v1h1v4H5V6h1z" />
      <path className="reaper-eyes" d="M7 7h1v2H7zm3 0h1v2h-1z" />
      <path d="M15 2h1v13h-1zM13 1h4v1h1v3h-1V4h-1V3h-3z" />
    </svg>
  );
}

export default function Cursor({ lightboxActive = false }: { lightboxActive?: boolean }) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [hint, setHint] = useState<Hint | null>(null);
  const [found, setFound] = useState(false);

  useEffect(() => setMounted(true), []);

  const overAlias = hint === secret;

  // Stay over the alias to wake a little companion. It follows for a few
  // seconds on empty space and steps aside for every other hint.
  useEffect(() => {
    if (overAlias === found) return;
    const id = window.setTimeout(() => setFound(overAlias), overAlias ? 1700 : 7000);
    return () => window.clearTimeout(id);
  }, [overAlias, found]);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;
    const root = document.documentElement;
    const desktop = window.matchMedia("(min-width: 701px) and (any-hover: hover) and (any-pointer: fine)");
    let frame = 0;
    let x = 0, y = 0;
    let active = false;
    let target: Element | null = null;
    let lastTarget: Element | null = null;
    let owner: HTMLElement | null = null;
    let current: Hint | null = null;
    let shown = false;
    let moved = false;
    let refreshLabel = false;
    let left = false, below = false;
    let edge = window.innerWidth - 280;
    let dismissed = false;

    const updateHint = (next: Hint | null) => {
      if (current?.text === next?.text && current?.icon === next?.icon) return;
      current = next;
      setHint(next);
    };

    const hide = () => {
      if (!active) return;
      cancelAnimationFrame(frame);
      frame = 0;
      active = shown = moved = refreshLabel = dismissed = false;
      target = lastTarget = owner = null;
      root.classList.remove("custom-pointer");
      updateHint(null);
      setFound(false);
    };

    const draw = () => {
      frame = 0;
      // A scroll or click can change what's under a stationary pointer.
      const under = target ?? document.elementFromPoint(x, y);
      if (under !== lastTarget || refreshLabel) {
        lastTarget = under;
        const nextOwner = under && hintTarget(under);
        if (nextOwner !== owner || refreshLabel) {
          owner = nextOwner;
          dismissed = false;
          updateHint(owner && hintFor(owner));
        }
        refreshLabel = false;
      }
      if (moved) {
        cursor.style.transform = `translate3d(${x}px,${y}px,0)`;
        moved = false;
      }
      if (left !== (x > edge)) {
        left = x > edge;
        cursor.toggleAttribute("data-left", left);
      }
      if (below !== (y < 72)) {
        below = y < 72;
        cursor.toggleAttribute("data-below", below);
      }
      if (!shown) {
        shown = true;
        root.classList.add("custom-pointer");
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch" || document.hidden) {
        if (active) hide();
        return;
      }
      if (!active || x !== event.clientX || y !== event.clientY) moved = true;
      active = true;
      x = event.clientX;
      y = event.clientY;
      target = event.target instanceof Element ? event.target : null;
      schedule();
    };
    const refresh = (event: Event) => {
      if (event.type === "resize") edge = window.innerWidth - 280;
      if (!active || dismissed) return;
      // A click may change the label of the same button (e.g. theme).
      if (event.type === "click") refreshLabel = true;
      target = null;
      schedule();
    };
    const key = (event: KeyboardEvent) => {
      if (event.key === "Tab") hide();
      if (active && event.key === "Escape") {
        dismissed = true;
        refreshLabel = false;
        updateHint(null);
        setFound(false);
      }
    };

    const listen = () => {
      edge = window.innerWidth - 280;
      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("pointerover", move, { passive: true });
      window.addEventListener("scroll", refresh, true);
      window.addEventListener("click", refresh);
      window.addEventListener("resize", refresh);
      window.addEventListener("keydown", key);
      window.addEventListener("blur", hide);
      root.addEventListener("pointerleave", hide);
      document.addEventListener("visibilitychange", hide);
    };
    const stop = () => {
      hide();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", move);
      window.removeEventListener("scroll", refresh, true);
      window.removeEventListener("click", refresh);
      window.removeEventListener("resize", refresh);
      window.removeEventListener("keydown", key);
      window.removeEventListener("blur", hide);
      root.removeEventListener("pointerleave", hide);
      document.removeEventListener("visibilitychange", hide);
    };
    const sync = () => desktop.matches ? listen() : stop();
    sync();
    desktop.addEventListener("change", sync);
    return () => {
      desktop.removeEventListener("change", sync);
      stop();
    };
  }, [mounted]);

  if (!mounted) return null;
  const reveal = overAlias && found;
  return createPortal(
    <div ref={cursorRef} aria-hidden="true"
      className={`cursor${hint ? " has-hint" : ""}${lightboxActive ? " lightbox-active" : ""}`}>
      <span className="cursor-ring" />
      <span className="cursor-dot" />
      {hint ? (
        <span key={hint.text} className={`cursor-hint${overAlias && !found ? " waiting" : ""}`}>
          {reveal ? <TinyReaper /> : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d={glyphs[hint.icon]} />
            </svg>
          )}
          {reveal ? "You found me!" : hint.text}
        </span>
      ) : found && !lightboxActive && <span className="cursor-friend"><TinyReaper /></span>}
    </div>,
    document.body
  );
}
