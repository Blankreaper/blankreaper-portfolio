"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type RefObject } from "react";

type CustomScrollbarProps = {
  scrollRef: RefObject<HTMLElement | null>;
};

export default function CustomScrollbar({ scrollRef }: CustomScrollbarProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [scrollThumb, setScrollThumb] = useState({ top: 0, height: 0 });
  const [scrollDragging, setScrollDragging] = useState(false);
  const dragStateRef = useRef({ startY: 0, startThumbTop: 0 });

  useEffect(() => {
    const content = scrollRef.current;
    if (!content) return;

    const updateScrollbar = () => {
      const track = trackRef.current;
      if (!track) return;

      const viewport = content.clientHeight;
      const total = content.scrollHeight;
      const trackHeight = track.clientHeight;
      if (!viewport || total <= viewport || !trackHeight) {
        setScrollThumb({ top: 0, height: 0 });
        return;
      }

      const height = Math.max(34, (viewport / total) * trackHeight);
      const maxTop = trackHeight - height;
      const top = (content.scrollTop / (total - viewport)) * maxTop;
      setScrollThumb({ top, height });
    };

    updateScrollbar();
    content.addEventListener("scroll", updateScrollbar, { passive: true });
    window.addEventListener("resize", updateScrollbar);

    const observer = new ResizeObserver(updateScrollbar);
    observer.observe(content);
    if (trackRef.current) observer.observe(trackRef.current);

    return () => {
      content.removeEventListener("scroll", updateScrollbar);
      window.removeEventListener("resize", updateScrollbar);
      observer.disconnect();
    };
  }, [scrollRef]);

  useEffect(() => {
    if (!scrollDragging) return;

    const handlePointerMove = (event: PointerEvent) => {
      const content = scrollRef.current;
      const track = trackRef.current;
      if (!content || !track || !scrollThumb.height) return;

      const maxTop = track.clientHeight - scrollThumb.height;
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
  }, [scrollDragging, scrollThumb.height, scrollThumb.top, scrollRef]);

  const handleScrollbarPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();

    const content = scrollRef.current;
    const track = trackRef.current;
    if (!content || !track || !scrollThumb.height) return;

    const target = event.target as HTMLElement;
    if (target.dataset.scrollThumb !== "true") {
      const rect = track.getBoundingClientRect();
      const clickY = Math.max(0, Math.min(rect.height, event.clientY - rect.top));
      const maxTop = rect.height - scrollThumb.height;
      if (maxTop > 0) {
        const top = Math.max(0, Math.min(maxTop, clickY - scrollThumb.height / 2));
        content.scrollTop = (top / maxTop) * (content.scrollHeight - content.clientHeight);
        setScrollThumb((current) => ({ ...current, top }));
      }
    }

    dragStateRef.current = {
      startY: event.clientY,
      startThumbTop: scrollThumb.top,
    };
    setScrollDragging(true);
  };

  return (
    <div
      ref={trackRef}
      className={`custom-scrollbar ${scrollThumb.height ? "is-visible" : ""} ${scrollDragging ? "is-dragging" : ""}`}
      onPointerDown={handleScrollbarPointerDown}
      aria-hidden="true"
    >
      <div
        className="custom-scrollbar-thumb"
        data-scroll-thumb="true"
        style={{
          height: scrollThumb.height,
          transform: `translateY(${scrollThumb.top}px)`,
        }}
      />
    </div>
  );
}
