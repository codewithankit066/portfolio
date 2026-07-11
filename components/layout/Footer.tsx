"use client";

import { motion } from "motion/react";

export default function Footer() {
  return (
    <footer className="border-t-2 border-black bg-[#111] text-[#ECE8E1]">
      <div
        className="
          mx-auto
          flex
          min-h-[60vh]
          max-w-[1600px]
          flex-col
          justify-between
          px-5
          py-10
          sm:px-8
          sm:py-12
        "
      >
        {/* Top */}

        <div>
          <p
            className="
              mb-5
              text-xs
              uppercase
              tracking-[5px]
              sm:mb-6
              sm:text-sm
              sm:tracking-[6px]
            "
          >
            End of Transmission
          </p>

          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="
              text-[clamp(3rem,12vw,12rem)]
              font-black
              uppercase
              leading-[0.9]
            "
          >
            DESIGN.
            <br />
            LOGIC.
            <br />
            CHAOS.
          </motion.h2>
        </div>

        {/* Bottom */}

        <div
          className="
            mt-16
            flex
            flex-col
            gap-8
            border-t
            border-white/20
            pt-8
            lg:mt-20
            lg:flex-row
            lg:items-center
            lg:justify-between
          "
        >
          <div>
            <p className="text-lg font-bold">
              darkVENOM
            </p>

            <p className="mt-2 text-sm text-white/60">
              Creative Developer • Chronically Online
            </p>
          </div>

          <div
            className="
              flex
              gap-6
              uppercase
              tracking-[3px]
              sm:gap-8
              sm:tracking-[4px]
            "
          >
            <a
              href="https://github.com/codewithankit066"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://x.com/Ankit01436"
              target="_blank"
              rel="noopener noreferrer"
            >
              Twitter
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}