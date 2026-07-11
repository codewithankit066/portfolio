import type { Metadata } from "next";
import "./globals.css";

import SmoothScroll from "@/components/providers/SmoothScroll";
import Progress from "@/components/ui/Progress";
import CustomCursor from "@/components/ui/CustomCursor";
import Loader from "@/components/layout/Loader";
import { CursorProvider } from "@/components/context/CursorProvider";

export const metadata = {
  title: "darkVENOM | Creative Developer",
  description:
    "Creative developer building brutalist interfaces, interactive experiences and experimental web projects.",

  keywords: [
    "Portfolio",
    "Frontend Developer",
    "Creative Developer",
    "Next.js",
    "React",
    "TypeScript",
  ],

  authors: [
    {
      name: "darkVENOM",
    },
  ],

  openGraph: {
    title: "darkVENOM | Creative Developer",
    description:
      "Creative developer building brutalist interfaces and interactive experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <CursorProvider>
          <Progress />

          <CustomCursor />

          <Loader />

          <SmoothScroll>
            {children}
          </SmoothScroll>
        </CursorProvider>
      </body>
    </html>
  );
}