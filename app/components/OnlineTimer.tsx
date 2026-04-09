"use client";
import { useEffect, useState } from "react";

export default function OnlineTimer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");

  return (
    <span
      className="accent-cyan"
      style={{ fontFamily: "var(--font-pixel)", fontSize: "0.5rem", letterSpacing: "0.1em" }}
    >
      {h}:{m}:{s}
    </span>
  );
}
