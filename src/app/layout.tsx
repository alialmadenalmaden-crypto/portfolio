import type { Metadata } from "next";
import { Alexandria, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CinematicDirector } from "@/components/CinematicDirector";
import { ProjectCaseStudyModal } from "@/components/ProjectCaseStudyModal";
import { FloatingSocialRadial } from "@/components/FloatingSocialRadial";

const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-alexandria",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "المعرض الشخصي | Portfolio",
  description: "الموقع الشخصي ومعرض الأعمال البرمجية.",
  icons: {
    icon: "/images/ali-logo.jpg",
    apple: "/images/ali-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ar"
      dir="rtl"
      data-accent="titanium"
      suppressHydrationWarning
      className={`${alexandria.variable} ${outfit.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=sessionStorage.getItem("luxury_portfolio_theme_override");var d=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches;var m=(s==="light"||s==="dark")?s:(d?"dark":"light");var r=document.documentElement;r.classList.remove("dark","light");r.classList.add(m);}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans antialiased cinematic-canvas selection:bg-slate-600 selection:text-white">
        {/* Soft Ambient Aurora Backlights */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden z-0"
        >
          <div className="ambient-orb-1" />
          <div className="ambient-orb-2" />
          <div className="ambient-orb-3" />
        </div>

        <AppProvider>
          {/* Interactive Cinematic Engine: Preloader Curtain + 60FPS Binary Depth Canvas + Mouse Spotlight */}
          <CinematicDirector />
          {/* Global Interactive Project Case Study Modal */}
          <ProjectCaseStudyModal />
          {/* Sticky Radial Social Links Dock */}
          <FloatingSocialRadial />

          <div className="relative z-10 flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 w-full">{children}</main>
            <Footer />
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
