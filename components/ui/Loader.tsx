"use client";

import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{
            duration: 0.9,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="
          fixed
          inset-0
          z-[99999]
          flex
          items-center
          justify-center
          bg-[#111]
          text-[#ECE8E1]
          "
        >
          <div className="text-center">

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-6 uppercase tracking-[6px]"
            >
              001
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-7xl font-black uppercase"
            >
              darkVENOM
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8 uppercase tracking-[8px]"
            >
              DESIGN.
              <br />
              LOGIC.
              <br />
              CHAOS.
            </motion.p>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}