"use client";

import { motion } from "motion/react";
import Section from "../layout/Section";
import Reveal from "../ui/Reveal";

const experiments = [
  "AI Chatbot",
  "Particle System",
  "Creative Cursor",
  "Brutalist Generator",
  "Coming Soon",
];

export default function Playground() {
  return (
    <Section
      id="playground"
      number="05"
      title="Playground"
    >
      <Reveal>
        <div className="grid gap-5 sm:gap-6 md:grid-cols-2">

          {experiments.map((item) => (

            <motion.div
              key={item}
              whileHover={{
                rotate: -2,
                scale: 1.03,
              }}
              transition={{
                duration: 0.25,
              }}
              className="
                cursor-pointer
                border-2
                border-black
                bg-white
                p-6
                sm:p-8
              "
            >

              <p
                className="
                  mb-6
                  text-[10px]
                  uppercase
                  tracking-[4px]
                  sm:mb-8
                  sm:text-xs
                  sm:tracking-[5px]
                "
              >
                Experiment
              </p>

              <h3
                className="
                  text-3xl
                  font-black
                  uppercase
                  leading-tight
                  sm:text-4xl
                "
              >
                {item}
              </h3>

            </motion.div>

          ))}

        </div>
      </Reveal>
    </Section>
  );
}