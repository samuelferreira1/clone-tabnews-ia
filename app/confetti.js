"use client";

import { useEffect, useState } from "react";
import Confetti from "react-confetti";

export default function FallingConfetti() {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateSize = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <div className="confetti" aria-hidden="true">
      {size.width > 0 && size.height > 0 && (
        <Confetti
          width={size.width}
          height={size.height}
          numberOfPieces={130}
          gravity={0.16}
          recycle
          run
        />
      )}
    </div>
  );
}
