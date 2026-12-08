"use client";

import Image from "next/image";
import { useEffect } from "react";

export default function CustomCursor() {
  useEffect(() => {
    const cursor = document.getElementById("custom-x-cursor");
    if (!cursor) return;

    const desktopPointer = window.matchMedia(
      "(min-width: 768px) and (hover: hover) and (pointer: fine)",
    );
    let pointerX = 0;
    let pointerY = 0;
    let animationFrame: number | null = null;

    const moveCursor = (event: PointerEvent) => {
      if (!desktopPointer.matches) {
        cursor.style.display = "none";
        return;
      }

      pointerX = event.clientX;
      pointerY = event.clientY;
      if (animationFrame !== null) return;

      animationFrame = window.requestAnimationFrame(() => {
        cursor.style.transform = `translate3d(${pointerX - 24}px, ${pointerY - 24}px, 0)`;
        cursor.style.display = "block";
        animationFrame = null;
      });
    };

    const hideCursor = () => {
      cursor.style.display = "none";
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
    };

    document.addEventListener("pointermove", moveCursor);
    document.addEventListener("mouseleave", hideCursor);

    return () => {
      document.removeEventListener("pointermove", moveCursor);
      document.removeEventListener("mouseleave", hideCursor);
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-9999 hidden h-12 w-12 will-change-transform"
      id="custom-x-cursor"
    >
      <Image
        alt=""
        className="h-12 w-12 select-none object-contain"
        draggable={false}
        height={48}
        src="/tedunand.webp"
        width={48}
      />
    </div>
  );
}
