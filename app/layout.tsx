import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Anton, Barlow, Rajdhani, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/lib/themes/ThemeProvider";
import { AppShell } from "@/components/hud/AppShell";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const barlow = Barlow({ weight: ["400", "600", "700"], subsets: ["latin"], variable: "--font-barlow" });
const rajdhani = Rajdhani({ weight: ["400", "600", "700"], subsets: ["latin"], variable: "--font-rajdhani" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  title: "GTA at Home",
  description: "Chores as video-game missions. Swap the aesthetic, keep the house clean.",
  applicationName: "GTA at Home",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "GTA at Home" },
  icons: { icon: "/icons/icon-192.png", apple: "/icons/icon-192.png" },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${barlow.variable} ${rajdhani.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <AppShell>{children}</AppShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
