"use client";

import { motion } from "motion/react";
import Section from "../layout/Section";

const words = [
  "DESIGN.",
  "LOGIC.",
  "CHAOS.",
];

export default function Manifesto() {
  return (
    <Section
      id="manifesto"
      number="02"
      title="Manifesto"
    >
      <div className="space-y-4 sm:space-y-6">

        {words.map((word, index) => (

          <motion.h2
            key={word}
            initial={{
              opacity: 0,
              y: 60,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              delay: index * 0.18,
              duration: 0.7,
            }}
            className="
              text-[clamp(2.8rem,12vw,8rem)]
              font-black
              uppercase
              leading-[0.9]
              break-words
            "
          >
            {word}
          </motion.h2>

        ))}

      </div>

      <motion.p
        initial={{
          opacity: 0,
          y: 30,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          delay: 0.5,
          duration: 0.8,
        }}
        className="
          mt-12
          max-w-2xl
          text-base
          leading-relaxed
          text-neutral-700
          sm:mt-16
          sm:text-lg
          lg:mt-20
          lg:text-xl
        "
      >
        I don't build websites to look pretty.
        <br />
        I build experiences that people remember.
        <br />
        Every interaction should have intention.
      </motion.p>

    </Section>
  );
}