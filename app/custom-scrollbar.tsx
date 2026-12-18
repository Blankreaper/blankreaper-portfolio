"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type RefObject } from "react";

type CustomScrollbarProps = {
  scrollRef: RefObject<HTMLElement | null>;
};

export default function CustomScrollbar({ scrollRef }: CustomScrollbarProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const thumbTopRef = useRef(0);
  const [thumbHeight, setThumbHeight] = useState(0);
  const [scrollDragging, setScrollDragging] = useState(false);
  const dragStateRef = useRef({ startY: 0, startThumbTop: 0 });

  useEffect(() => {
    const content = scrollRef.current;
    if (!content) return;

    const track = trackRef.current;
    const thumb = thumbRef.current;
    if (!track || !thumb) return;

    let ratio = 0;
    const position = () => {
      const top = content.scrollTop * ratio;
      if (thumbTopRef.current === top) return;
      thumbTopRef.current = top;
      thumb.style.transform = `translateY(${top}px)`;
    };

    const updateScrollbar = () => {
      const viewport = content.clientHeight;
      const total = content.scrollHeight;
      const trackHeight = track.clientHeight;
      const height = viewport && total > viewport && trackHeight
        ? Math.max(34, (viewport / total) * trackHeight)
        : 0;
      ratio = height ? (trackHeight - height) / (total - viewport) : 0;
      setThumbHeight(height);
      position();
    };

    updateScrollbar();
    content.addEventListener("scroll", position, { passive: true });
    window.addEventListener("resize", updateScrollbar);

    const observer = new ResizeObserver(updateScrollbar);
    observer.observe(content);
    observer.observe(track);
    // Content can grow without changing the scroll viewport itself.
    for (const child of content.children) observer.observe(child);

    return () => {
      content.removeEventListener("scroll", position);
      window.removeEventListener("resize", updateScrollbar);
      observer.disconnect();
    };
  }, [scrollRef]);

  useEffect(() => {
    if (!scrollDragging) return;

    const handlePointerMove = (event: PointerEvent) => {
      const content = scrollRef.current;
      const track = trackRef.current;
      if (!content || !track || !thumbHeight) return;

      const maxTop = track.clientHeight - thumbHeight;
      if (maxTop <= 0) return;

      const delta = event.clientY - dragStateRef.current.startY;
      const thumbTop = Math.max(
        0,
        Math.min(maxTop, dragStateRef.current.startThumbTop + delta)
      );
      const progress = thumbTop / maxTop;
      content.scrollTop = progress * (content.scrollHeight - content.clientHeight);
    };

    const stopDragging = () => setScrollDragging(false);

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", stopDragging);
    window.addEventListener("pointercancel", stopDragging);
    document.body.style.userSelect = "none";

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", stopDragging);
      window.removeEventListener("pointercancel", stopDragging);
      document.body.style.userSelect = "";
    };
  }, [scrollDragging, thumbHeight, scrollRef]);

  const handleScrollbarPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();

    const content = scrollRef.current;
    const track = trackRef.current;
    if (!content || !track || !thumbHeight) return;

    let startThumbTop = thumbTopRef.current;
    const target = event.target as HTMLElement;
    if (target.dataset.scrollThumb !== "true") {
      const rect = track.getBoundingClientRect();
      const clickY = Math.max(0, Math.min(rect.height, event.clientY - rect.top));
      const maxTop = rect.height - thumbHeight;
      if (maxTop > 0) {
        const top = Math.max(0, Math.min(maxTop, clickY - thumbHeight / 2));
        content.scrollTop = (top / maxTop) * (content.scrollHeight - content.clientHeight);
        startThumbTop = top;
      }
    }

    dragStateRef.current = {
      startY: event.clientY,
      startThumbTop,
    };
    setScrollDragging(true);
  };

  return (
    <div
      ref={trackRef}
      className={`custom-scrollbar ${thumbHeight ? "is-visible" : ""} ${scrollDragging ? "is-dragging" : ""}`}
      onPointerDown={handleScrollbarPointerDown}
      aria-hidden="true"
    >
      <div
        className="custom-scrollbar-thumb"
        ref={thumbRef}
        data-scroll-thumb="true"
        style={{ height: thumbHeight, transform: "translateY(0px)" }}
      />
    </div>
  );
}
