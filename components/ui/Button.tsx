"use client";

import { motion, useMotionValue } from "motion/react";
import { useRef } from "react";
import { useCursor } from "../context/CursorProvider";

export default function Button({
  children,
}: {
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLButtonElement>(null);

  const { setText } = useCursor();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  function handleMove(e: React.MouseEvent<HTMLButtonElement>) {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    x.set((mouseX - centerX) * 0.2);
    y.set((mouseY - centerY) * 0.2);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);

    setText("");
  }

  return (
    <motion.button
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMove}
      onMouseEnter={() => setText("ENTER")}
      onMouseLeave={handleLeave}
      whileTap={{ scale: 0.96 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className="
        border-2
        border-black
        bg-black
        px-8
        py-4
        uppercase
        font-bold
        tracking-[5px]
        text-white
        hover:bg-[#D72638]
      "
    >
      {children}
    </motion.button>
  );
}