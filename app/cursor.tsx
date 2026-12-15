"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export default function Cursor({ preview = null, lightboxActive = false }: {
  preview?: string | null;
  lightboxActive?: boolean;
}) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;
    let frame: number | null = null;
    let x = 0;
    let y = 0;
    let visible = false;

    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      x = event.clientX;
      y = event.clientY;
      // Coalesce input events without rerendering the page or changing layout.
      if (frame !== null) return;
      frame = requestAnimationFrame(() => {
        frame = null;
        cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        if (!visible) {
          cursor.style.opacity = "1";
          visible = true;
        }
      });
    };
    const leave = () => {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      cursor.style.opacity = "0";
      visible = false;
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", leave);
    document.documentElement.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", leave);
    return () => {
      leave();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", leave);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", leave);
    };
  }, [mounted]);

  if (!mounted) return null;

  // Keep the moving layer outside page clipping and transition containers.
  return createPortal(
    <div ref={cursorRef}
      className={`cursor ${preview ? "previewing" : ""} ${lightboxActive ? "lightbox-active" : ""}`}
      aria-hidden="true">
      {preview ? <span>{preview}</span> : <span className="cursor-dot" />}
    </div>,
    document.body
  );
}
