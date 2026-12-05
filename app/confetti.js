"use client";

import { useEffect, useState } from "react";
import Confetti from "react-confetti";

export default function FallingConfetti() {
  const [size, setSize] = useState({ width: 1920, height: 1080 });
  const [motionAllowed, setMotionAllowed] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updateMotionPreference = () =>
      setMotionAllowed(!motionPreference.matches);
    const updateSize = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });

    updateSize();
    updateMotionPreference();
    window.addEventListener("resize", updateSize);
    motionPreference.addEventListener("change", updateMotionPreference);
    return () => {
      window.removeEventListener("resize", updateSize);
      motionPreference.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  if (!motionAllowed) return null;

  return (
    <div className="confetti" aria-hidden="true">
      <Confetti
        width={size.width}
        height={size.height}
        numberOfPieces={180}
        colors={["#c4f07c", "#f5f5f0", "#f2bd55", "#90d6b8"]}
        gravity={0.16}
        recycle
        run
      />
    </div>
  );
}
