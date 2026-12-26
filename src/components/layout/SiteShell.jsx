// src/components/layout/SiteShell.jsx
"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";

export default function SiteShell({ children }) {
  const pathname = usePathname();
  const isDemoRoute = pathname?.startsWith("/demos");

  if (isDemoRoute) {
    return <>{children}</>;
  }

  return (
    <div className="relative flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-1">{children}</div>
      {/* <Footer /> */}
      <FloatingWhatsApp />
    </div>
  );
}