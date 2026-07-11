"use client";

import { useState } from "react";
import Section from "../layout/Section";
import { useCursor } from "../context/CursorProvider";

export default function Terminal() {
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState<string[]>([]);

  const { setText } = useCursor();

  function runCommand() {
    const value = command.trim().toLowerCase();

    if (!value) return;

    switch (value) {
      case "help":
        setHistory((prev) => [
          ...prev,
          "> help",
          "",
          "Available Commands",
          "────────────────────",
          "help",
          "whoami",
          "manifesto",
          "projects",
          "posters",
          "clear",
          "",
        ]);
        break;

      case "whoami":
        setHistory((prev) => [
          ...prev,
          "> whoami",
          "",
          "darkVENOM",
          "Creative Developer",
          "Chronically Online",
          "Building interactive experiences.",
          "",
        ]);
        break;

      case "manifesto":
        setHistory((prev) => [
          ...prev,
          "> manifesto",
          "",
          "DESIGN.",
          "LOGIC.",
          "CHAOS.",
          "",
        ]);
        break;

      case "projects":
        setHistory((prev) => [
          ...prev,
          "> projects",
          "",
          "01  AI CHATBOT",
          "02  PORTFOLIO",
          "03  POSTER COLLECTION",
          "",
        ]);
        break;

      case "posters":
        setHistory((prev) => [
          ...prev,
          "> posters",
          "",
          "ALL LADIES",
          "OLD MAN",
          "THEIR DUTY. OUR FREEDOM.",
          "",
        ]);
        break;

      case "clear":
        setHistory([]);
        break;

      case "chaos":
        setHistory((prev) => [
          ...prev,
          "> chaos",
          "",
          "Chaos Protocol Activated.",
          "Reality is slightly unstable...",
          "",
        ]);
        break;

      case "venom":
        setHistory((prev) => [
          ...prev,
          "> venom",
          "",
          "Identity Protected.",
          "Craft Above Everything.",
          "",
        ]);
        break;

      case "coffee":
        setHistory((prev) => [
          ...prev,
          "> coffee",
          "",
          "Error 418",
          "I'm a teapot ☕",
          "",
        ]);
        break;

      case "matrix":
        setHistory((prev) => [
          ...prev,
          "> matrix",
          "",
          "Wake up, darkVENOM...",
          "The interface has you.",
          "",
        ]);
        break;

      case "42":
        setHistory((prev) => [
          ...prev,
          "> 42",
          "",
          "Correct.",
          "Now discover the question.",
          "",
        ]);
        break;

      default:
        setHistory((prev) => [
          ...prev,
          `> ${command}`,
          "",
          "Unknown command.",
          "Type 'help' to see available commands.",
          "",
        ]);
    }

    setCommand("");
  }

  return (
    <Section
      id="terminal"
      number="07"
      title="Terminal"
    >
      <div
        onMouseEnter={() => setText("TYPE")}
        onMouseLeave={() => setText("")}
        className="
          border-2
          border-black
          bg-[#111]
          text-[#ECE8E1]
          p-5
          sm:p-8
          min-h-[420px]
          sm:min-h-[500px]
          flex
          flex-col
        "
      >
        {/* Header */}

        <div className="flex items-center justify-between border-b border-white/20 pb-4">
          <h2 className="text-lg font-black uppercase tracking-[4px] sm:text-xl sm:tracking-[6px]">
            TERMINAL
          </h2>

          <span className="text-xs uppercase tracking-[3px] sm:text-sm sm:tracking-[4px]">
            v1.0
          </span>
        </div>

        {/* Terminal Body */}

        <div className="flex-1 py-6 font-mono text-base sm:py-8 sm:text-lg">

          <p className="mb-6 opacity-60 sm:mb-8">
            Type <span className="text-white">help</span> to begin.
          </p>

          {/* Output */}

          <div className="mb-6 space-y-1 whitespace-pre-wrap sm:mb-8">
            {history.map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </div>

          {/* Input */}

          <div className="flex items-center gap-3">

            <span className="text-[#D72638]">{">"}</span>

            <input
              autoFocus
              autoComplete="off"
              spellCheck={false}
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  runCommand();
                }
              }}
              className="
                flex-1
                bg-transparent
                outline-none
                text-[#ECE8E1]
                caret-[#D72638]
              "
            />

          </div>

        </div>

      </div>
    </Section>
  );
}