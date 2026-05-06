import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FocusTrack – Pomodoro Timer & Study Analytics for Students",
  description: "Boost your study sessions with a Pomodoro timer, subject-based analytics, and distraction blocking. Built for college students and online learners."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="7d4b0fa8-cfea-4ae5-bdf3-47813728421d"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
