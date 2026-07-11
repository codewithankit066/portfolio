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
      className="fixed top-0 left-0 z-50 w-full border-b-2 border-black bg-[#ECE8E1]/90 backdrop-blur-md"
    >
      <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-8">

        {/* Logo */}

        <div>
          <p className="text-xs uppercase tracking-[5px]">
            001
          </p>

          <h2 className="text-xl font-black">
            DV
          </h2>
        </div>

        {/* Navigation */}

        <div className="hidden gap-10 md:flex">

          {links.map((link) => (

            <a
              key={link.name}
              href={link.href}
             className={`uppercase tracking-[4px] text-sm transition-colors hover:text-[#D72638] ${
                activeSection === link.href.replace("#", "")
                   ? "text-[#D72638]"
                   : ""
           }`}
            >
              {link.name}
            </a>

          ))}

        </div>

      </div>
    </motion.nav>
  );
}