"use client";

import useActiveSection from "@/hooks/useActiveSection";
import { motion } from "motion/react";

const links = [
  {
    name: "Manifesto",
    href: "#manifesto",
  },
  {
    name: "Work",
    href: "#work",
  },
  {
    name: "Posters",
    href: "#posters",
  },
  {
    name: "Playground",
    href: "#playground",
  },
  {
    name: "Contact",
    href: "#contact",
  },
];

export default function Navbar() {
  const activeSection = useActiveSection();

  return (
    <motion.nav
      initial={{ y: -70 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7 }}
      className="
        fixed
        top-0
        left-0
        z-50
        w-full
        border-b-2
        border-black
        bg-[#ECE8E1]/90
        backdrop-blur-md
      "
    >
      <div
        className="
          mx-auto
          flex
          h-16
          max-w-[1600px]
          items-center
          justify-between
          px-4
          sm:h-20
          sm:px-6
          lg:px-8
        "
      >
        {/* Logo */}

        <div className="select-none">
          <p className="text-[10px] uppercase tracking-[4px] sm:text-xs sm:tracking-[5px]">
            001
          </p>

          <h2 className="text-lg font-black sm:text-xl">
            DV
          </h2>
        </div>

        {/* Desktop Navigation */}

        <div className="hidden items-center gap-6 lg:flex xl:gap-10">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`
                text-sm
                uppercase
                tracking-[3px]
                transition-colors
                hover:text-[#D72638]
                ${
                  activeSection === link.href.replace("#", "")
                    ? "text-[#D72638]"
                    : ""
                }
              `}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile */}

        <div className="lg:hidden">
          <span className="text-xs font-bold uppercase tracking-[4px]">
            MENU
          </span>
        </div>
      </div>
    </motion.nav>
  );
}