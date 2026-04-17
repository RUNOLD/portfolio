import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { FloatingDock } from "@/components/FloatingDock";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";
import { SystemStatus } from "@/components/SystemStatus";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cyber-Luxury Portfolio",
  description: "A high-end SaaS portfolio with cyber-luxury aesthetics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-[#00f0ff]/30 bg-[#020617] text-slate-300">
        <CustomCursor />
        <SmoothScroll>
          <div className="flex-1 flex flex-col min-h-screen">
            {children}
            <SystemStatus />
          </div>
        </SmoothScroll>
        <FloatingDock />
      </body>
    </html>
  );
}
