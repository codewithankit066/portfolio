"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import Section from "../layout/Section";

const experiments = [
  "Human × AI",
  "Editorial Systems",
  "Creative Coding",
  "Motion Systems",
  "Experimental UI",
  "Typography",
  "Interactive Experiences",
];

export default function Laboratory() {
  const [currentExperiment, setCurrentExperiment] = useState("");

  useEffect(() => {
    const random =
      experiments[Math.floor(Math.random() * experiments.length)];

    setCurrentExperiment(random);
  }, []);

  return (
    <Section
      id="laboratory"
      number="06"
      title="Laboratory"
    >
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">

        {/* LEFT */}

        <div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="
              text-[clamp(2.8rem,10vw,6rem)]
              font-black
              uppercase
              leading-[0.9]
            "
          >
            CURRENTLY
            <br />
            EXPLORING
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="
              mt-6
              text-xl
              uppercase
              tracking-[3px]
              text-[#D72638]
              sm:mt-10
              sm:text-3xl
              sm:tracking-[4px]
            "
          >
            {currentExperiment}
          </motion.p>

        </div>

        {/* RIGHT */}

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-6 sm:space-y-8"
        >

          <div className="border-b-2 border-black pb-5 sm:pb-6">

            <p className="mb-2 text-xs uppercase tracking-[4px] opacity-60 sm:text-sm sm:tracking-[5px]">
              STATUS
            </p>

            <p className="text-xl font-black uppercase text-[#D72638] sm:text-2xl">
              ONLINE
            </p>

          </div>

          <div className="border-b-2 border-black pb-5 sm:pb-6">

            <p className="mb-2 text-xs uppercase tracking-[4px] opacity-60 sm:text-sm sm:tracking-[5px]">
              FOCUS
            </p>

            <p className="text-lg uppercase sm:text-xl">
              Design Systems
            </p>

          </div>

          <div className="border-b-2 border-black pb-5 sm:pb-6">

            <p className="mb-2 text-xs uppercase tracking-[4px] opacity-60 sm:text-sm sm:tracking-[5px]">
              MINDSET
            </p>

            <p className="text-lg uppercase sm:text-xl">
              Design.
              <br />
              Logic.
              <br />
              Chaos.
            </p>

          </div>

        </motion.div>

      </div>
    </Section>
  );
}