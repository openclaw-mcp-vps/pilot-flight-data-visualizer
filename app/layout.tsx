import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FlightLog Visualizer – Turn Flight Logs into Shareable Interactive Maps",
  description: "Upload your pilot logbook and generate beautiful interactive flight path visualizations for your portfolio. Perfect for professional pilots."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f8477e5c-05cb-442b-81d8-8d4a04e83b13"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
