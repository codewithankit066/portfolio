"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Section from "../layout/Section";
import { useCursor } from "../context/CursorProvider";

const posters = [
  {
    title: "ALL LADIES",
    subtitle: "Editorial Poster",
    image: "/posters/all-ladies.png",
  },
  {
    title: "OLD MAN",
    subtitle: "Character Exploration",
    image: "/posters/old-man.jpg",
  },
  {
    title: "THEIR DUTY. OUR FREEDOM.",
    subtitle: "Social Awareness",
    image: "/posters/freedom.png",
  },
];

export default function Posters() {
  const { setText } = useCursor();

  return (
    <Section
      id="posters"
      number="04"
      title="Poster Exhibition"
    >
      <div className="space-y-24 sm:space-y-32 lg:space-y-40">
        {posters.map((poster, index) => (
          <motion.article
            key={poster.title}
            onMouseEnter={() => setText("OPEN")}
            onMouseLeave={() => setText("")}
            initial={{
              opacity: 0,
              y: 80,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.8,
              delay: index * 0.1,
            }}
          >
            <div
              className="
                mb-5
                flex
                flex-col
                gap-2
                sm:mb-6
                sm:flex-row
                sm:items-center
                sm:justify-between
              "
            >
              <span className="text-xs uppercase tracking-[4px] sm:text-sm sm:tracking-[5px]">
                Poster {String(index + 1).padStart(2, "0")}
              </span>

              <span className="text-xs uppercase tracking-[4px] sm:text-sm sm:tracking-[5px]">
                {poster.subtitle}
              </span>
            </div>

            <div className="overflow-hidden border-2 border-black">
              <Image
                src={poster.image}
                alt={poster.title}
                width={1600}
                height={2000}
                className="
                  w-full
                  transition-transform
                  duration-700
                  hover:scale-[1.02]
                "
              />
            </div>

            <h2
              className="
                mt-6
                text-[clamp(2.4rem,10vw,6rem)]
                font-black
                uppercase
                leading-[0.9]
                sm:mt-8
              "
            >
              {poster.title}
            </h2>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}