"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

type CursorContextType = {
  text: string;
  setText: (text: string) => void;
};

const CursorContext = createContext<CursorContextType | null>(null);

export function CursorProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [text, setText] = useState("");

  return (
    <CursorContext.Provider
      value={{
        text,
        setText,
      }}
    >
      {children}
    </CursorContext.Provider>
  );
}

export function useCursor() {
  const context = useContext(CursorContext);

  if (!context) {
    throw new Error(
      "useCursor must be used inside CursorProvider"
    );
  }

  return context;
}