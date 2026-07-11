"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useCursor } from "../context/CursorProvider";

export default function CustomCursor() {
  const [mouse, setMouse] = useState({
    x: 0,
    y: 0,
  });

  const { text } = useCursor();

  useEffect(() => {
    function move(e: MouseEvent) {
      setMouse({
        x: e.clientX,
        y: e.clientY,
      });
    }

    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, []);

  const expanded = text !== "";

  return (
    <motion.div
      animate={{
        x: mouse.x,
        y: mouse.y,
        width: expanded ? 120 : 48,
        height: expanded ? 48 : 48,
        borderRadius: expanded ? 8 : 4,
      }}
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 35,
      }}
      className="
      fixed
      top-0
      left-0
      z-[99999]
      -translate-x-1/2
      -translate-y-1/2
      pointer-events-none
      border-2
      border-black
      bg-[#ECE8E1]
      flex
      items-center
      justify-center
      overflow-hidden
      mix-blend-difference
      "
    >
      {expanded ? (
        <span
          className="
          text-xs
          uppercase
          tracking-[4px]
          font-bold
          whitespace-nowrap
          "
        >
          {text}
        </span>
      ) : (
        <div className="w-2 h-2 bg-black" />
      )}
    </motion.div>
  );
}