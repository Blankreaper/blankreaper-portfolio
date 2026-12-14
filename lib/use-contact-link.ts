"use client";

import { useEffect, useState } from "react";

const EMAIL = "nshihabx@gmail.com";
const MAILTO = `mailto:${EMAIL}`;
const GMAIL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}`;

export function useContactLink() {
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const mobile = /Android|iPhone|iPad|iPod|Mobile|Windows Phone/i.test(navigator.userAgent)
      || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    setDesktop(!mobile);
  }, []);

  return desktop
    ? { href: GMAIL, target: "_blank", rel: "noopener noreferrer" }
    : { href: MAILTO };
}
