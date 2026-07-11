"use client";

import Image from "next/image";
import { motion } from "motion/react";

type Props = {
  x: number;
  y: number;
  image: string;
  visible: boolean;
};

export default function ProjectPreview({
  x,
  y,
  image,
  visible,
}: Props) {
    return (
  <motion.div
    animate={{
      x,
      y,
      opacity: visible ? 1 : 0,
      scale: visible ? 1 : 0.9,
    }}
    transition={{
      type: "spring",
      stiffness: 250,
      damping: 25,
    }}
    className="pointer-events-none fixed left-0 top-0 z-[999]"
  >
    {image && (
      <div className="overflow-hidden border-2 border-black bg-white shadow-2xl">
        <Image
          src={image}
          alt=""
          width={320}
          height={220}
          className="w-72 object-cover"
        />
      </div>
    )}
  </motion.div>
);

}