"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{
            duration: 0.75,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="
            fixed
            inset-0
            z-[99999]
            flex
            items-center
            justify-center
            bg-black
            text-[#ECE8E1]
          "
        >
          <div className="text-center">

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="mb-5 text-xs uppercase tracking-[8px]"
            >
              ISSUE 001
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="
                text-[clamp(4rem,12vw,8rem)]
                font-black
                uppercase
                leading-none
              "
            >
              DV.
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="
                mt-8
                space-y-1
                text-xs
                uppercase
                tracking-[6px]
                text-white/70
              "
            >
              <p>DESIGN.</p>
              <p>LOGIC.</p>
              <p>CHAOS.</p>
            </motion.div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}