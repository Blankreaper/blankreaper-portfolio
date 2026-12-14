"use client";

import { useEffect } from "react";

export default function ThemeSync() {
  useEffect(() => {
    const saved = window.localStorage.getItem("blankreaper-theme");
    if (saved === "light" || saved === "dark") {
      document.documentElement.dataset.theme = saved;
    }
  }, []);

  return null;
}
