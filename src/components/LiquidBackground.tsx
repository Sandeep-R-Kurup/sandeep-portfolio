"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const FluidCursor = dynamic(() => import("./FluidCursor"), { ssr: false });

/** Static gradient fallback + fluid sim on capable desktop devices. */
export default function LiquidBackground() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduced.matches);
    update();
    fine.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="liquid-fallback pointer-events-none fixed inset-0 z-0" />
      {enabled && <FluidCursor />}
    </>
  );
}
