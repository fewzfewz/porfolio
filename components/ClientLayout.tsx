"use client";

import { ThemeProvider } from "next-themes";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/ui/PageTransition";
import ScrollProgress from "@/components/ui/ScrollProgress";
import CustomCursor from "@/components/ui/CustomCursor";
import CommandPalette from "@/components/ui/CommandPalette";
import Canvas3DHero from "@/components/ui/Canvas3DHero";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <ThemeProvider
        attribute="class"
        defaultTheme="dark"
        enableSystem
        disableTransitionOnChange
      >
        <Canvas3DHero />
        <CustomCursor />
        <CommandPalette />
        <ScrollProgress />
        <Navbar />
        <div className="flex-1 relative z-10">
          <PageTransition>{children}</PageTransition>
        </div>
        <Footer />
      </ThemeProvider>
    </>
  );
}
