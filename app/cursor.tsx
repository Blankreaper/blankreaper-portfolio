"use client";

import { useEffect, useState } from "react";

export default function Cursor() {
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (event: MouseEvent | PointerEvent) => {
      setCursor({ x: event.clientX, y: event.clientY });
      setVisible(true);
    };
    const leave = () => setVisible(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("mouseleave", leave);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <div
      className={`cursor ${visible ? "visible" : ""}`}
      style={{ left: cursor.x, top: cursor.y }}
      aria-hidden="true"
    >
      <span className="cursor-dot" />
    </div>
  );
}
