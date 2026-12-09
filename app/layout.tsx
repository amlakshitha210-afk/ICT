import type { Metadata } from "next";
import { Abhaya_Libre, Noto_Sans_Sinhala, Noto_Sans_Tamil, Inter, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import { ProgressProvider } from "@/lib/progress";
import { ThemeProvider } from "@/lib/theme";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

// AUROS typography — Matter substitute: Inter at weights 400–600.
// Sinhala renders in Abhaya Libre (Unicode Sinhala editorial font) with
// Noto Sans Sinhala as safety fallback. The user-supplied Tharu Cooper
// (legacy 8-bit file) is declared via @font-face and sits first in the
// Sinhala stack — a future Unicode build of it takes over automatically.
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});
const sinhala = Abhaya_Libre({
  subsets: ["sinhala", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sinhala",
  display: "swap",
});
const sinhalaFallback = Noto_Sans_Sinhala({
  subsets: ["sinhala"],
  weight: ["400", "500", "700"],
  variable: "--font-sinhala-fallback",
  display: "swap",
});
const tamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  weight: ["400", "500", "700"],
  variable: "--font-tamil",
  display: "swap",
});
const jbmono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jbmono",
  display: "swap",
});
// user-supplied Tharu Cooper — legacy 8-bit Sinhala file. It carries no
// Unicode Sinhala cmap, so it never renders today; a Unicode build of the
// same family dropped into this path takes over automatically.
const tharu = localFont({
  src: "../public/fonts/TharuDigitalSinhalaCooper.ttf",
  variable: "--font-tharu",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ICTCodeLab by Design Prose Studio — A/L Python · සිංහල · தமிழ்",
  description:
    "Learn the hard parts of A/L ICT — Python, algorithms, flowcharts and SQL — explained step by step in Sinhala, English and Tamil. Free quizzes, structured questions, XP and a browser Python playground. By Design Prose Studio, developed by Lakshitha Amarakoon.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="si"
      suppressHydrationWarning
      className={`${inter.variable} ${sinhala.variable} ${sinhalaFallback.variable} ${tamil.variable} ${jbmono.variable} ${tharu.variable}`}
    >
      <head>
        {/* apply saved theme before first paint to avoid a flash.
            old colour variants (abyss/midnight/ocean/grape/sunset) fold into dark. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('codelab.theme');if(t==='abyss'||t==='midnight'||t==='ocean'||t==='grape'||t==='sunset')t='dark';if(t)document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body className="font-body antialiased">
        {/* bioluminescent orbs drifting behind everything */}
        <div className="orbs" aria-hidden>
          <span className="orb orb-1" />
          <span className="orb orb-2" />
          <span className="orb orb-3" />
        </div>
        <LanguageProvider>
          <ThemeProvider>
            <ProgressProvider>
              <Nav />
              <main className="min-h-[70vh]">{children}</main>
              <Footer />
            </ProgressProvider>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
