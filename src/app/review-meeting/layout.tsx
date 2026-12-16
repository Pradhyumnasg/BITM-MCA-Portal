"use client";

import { usePathname } from "next/navigation";
import ReviewLayout from "@/review/layouts/ReviewLayout";
import { OutletProvider } from "@/review/router";

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/review-meeting") return children;
  return <OutletProvider content={children}><ReviewLayout /></OutletProvider>;
}
