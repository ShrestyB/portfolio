import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Providers from "@/components/Providers";
import { site } from "@/content/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-jbmono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${site.name} | ${site.role}`,
  description: site.tagline,
};

// Runs before first paint: applies a saved dark preference (otherwise stays light), and marks the intro
// curtain as already seen in this tab so it does not flash on reload.
// (It also clears settings left by the 11 Dec theme comparison, so everyone starts on the original light theme.)
const themeScript = `(function(){var h=document.documentElement;try{if(localStorage.getItem('palette')!==null){localStorage.removeItem('palette');localStorage.removeItem('theme');}localStorage.removeItem('trial');if(localStorage.getItem('theme')==='dark'){h.classList.add('dark');}}catch(e){}try{if(sessionStorage.getItem('intro')==='1'){h.classList.add('intro-seen');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{`.intro{display:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-screen bg-bg font-sans text-ink antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
