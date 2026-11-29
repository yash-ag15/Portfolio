import type { Metadata, Viewport } from "next";
import { Anybody, Newsreader } from "next/font/google";
import { site } from "@/data/site";
import { HatCursor } from "@/components/HatCursor";
import { plain } from "@/components/Highlight";
import "./globals.css";

const display = Anybody({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["wdth"],
});

const serif = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const fullName = `${site.name.first} ${site.name.last}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${fullName} — ${site.role}`, template: `%s — ${fullName}` },
  description: plain(site.intro),
  openGraph: {
    title: `${fullName} — ${site.role}`,
    description: plain(site.intro),
    url: site.url,
    siteName: fullName,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: fullName, description: plain(site.intro) },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

// Runs before paint: applies the saved theme (no flash of the wrong colours), and
// marks the page so the intro loader is skipped when the visitor came back with
// Back/Forward or arrived from another page of this site.
const themeScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('theme');if(!t){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.dataset.theme=t;var n=performance.getEntriesByType('navigation')[0],k=n&&n.type,r=document.referrer,s=false;try{s=!!r&&new URL(r).origin===location.origin}catch(e){}if(k==='back_forward'||(k==='navigate'&&s))d.dataset.intro='skip'}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <HatCursor />
      </body>
    </html>
  );
}
