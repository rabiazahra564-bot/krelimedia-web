"use client";

import { useEffect } from "react";

/**
 * Removes `bis_skin_checked` attributes injected by browser extensions
 * (e.g., "Browser in Sidebar") before React hydrates, preventing
 * hydration mismatch errors.
 */
export default function HydrationFix() {
  useEffect(() => {
    try {
      document.querySelectorAll("[bis_skin_checked]").forEach((el) => {
        el.removeAttribute("bis_skin_checked");
      });
    } catch {}
  }, []);
  return null;
}