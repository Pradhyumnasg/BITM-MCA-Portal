import { PortalSessionProvider } from "@/components/PortalSession";
import { AttributionWatermark } from "@/components/layout/AttributionWatermark";
import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import Footer from "@/review/components/common/Footer";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { ClientProviders } from "@/components/ClientProviders";
import { QuickLinksShell } from "@/components/layout/QuickLinksShell";
import { PortalFrame } from "@/components/layout/PortalFrame";




export const metadata: Metadata = {
  title: "Ballari Institute of Technology and Management | Department of MCA",
  description: "Official Academic & LMS Portal for Department of Master of Computer Applications, BITM Ballari.",
  icons: {
    icon: [
      { url: "/mca-logo.png", type: "image/png" },
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/mca-logo.png",
    apple: "/mca-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="site-shell min-h-screen flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <PortalSessionProvider>
        <Navbar />
        <main id="main-content" className="flex-1 min-w-0">
          <PortalFrame><QuickLinksShell>{children}</QuickLinksShell></PortalFrame>
        </main>
        <Footer />
        <AttributionWatermark />
        <ClientProviders />
        </PortalSessionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
