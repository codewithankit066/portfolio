"use client";

import { motion } from "motion/react";
import Section from "../layout/Section";
import Reveal from "../ui/Reveal";

export default function Contact() {
  return (
    <Section
      id="contact"
      number="06"
      title="Transmission"
    >
      <Reveal>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Left */}

          <div>

            <p
              className="
                mb-4
                text-xs
                uppercase
                tracking-[4px]
                sm:text-sm
                sm:tracking-[5px]
              "
            >
              End of Transmission
            </p>

            <h2
              className="
                text-[clamp(3rem,10vw,6rem)]
                font-black
                uppercase
                leading-[0.9]
              "
            >
              Stay
              <br />
              Curious.
            </h2>

          </div>

          {/* Right */}

          <div className="space-y-5 sm:space-y-6">

            <motion.a
              whileHover={{ x: 10 }}
              href="https://github.com/codewithankit066"
              target="_blank"
              rel="noopener noreferrer"
              className="
                block
                border-b-2
                border-black
                pb-4
                text-2xl
                font-black
                uppercase
                sm:pb-5
                sm:text-3xl
              "
            >
              Github →
            </motion.a>

            <motion.a
              whileHover={{ x: 10 }}
              href="https://x.com/Ankit01436"
              target="_blank"
              rel="noopener noreferrer"
              className="
                block
                border-b-2
                border-black
                pb-4
                text-2xl
                font-black
                uppercase
                sm:pb-5
                sm:text-3xl
              "
            >
              Twitter →
            </motion.a>

            <motion.a
              whileHover={{ x: 10 }}
              href="#"
              className="
                block
                border-b-2
                border-black
                pb-4
                text-2xl
                font-black
                uppercase
                sm:pb-5
                sm:text-3xl
              "
            >
              Discord
              <br />

              <span className="text-base font-normal lowercase sm:text-lg">
                ankitchoudhary0901_50001
              </span>

            </motion.a>

          </div>

        </div>
      </Reveal>
    </Section>
  );
}