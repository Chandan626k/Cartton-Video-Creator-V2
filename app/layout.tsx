import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cartton Video Creator",
  description: "Plan short-form videos, write scripts and prepare scenes with Cartton Video Creator."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}