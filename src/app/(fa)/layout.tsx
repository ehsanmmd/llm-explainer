import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "../globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { siteUrl } from "@/lib/site";

const vazirmatn = localFont({
  src: "../fonts/Vazirmatn[wght].woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-vazirmatn",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "توکن چیه؟ | راهنمای تعاملی LLM از توکن تا ترنسفورمر",
  description:
    "یک راهنمای تعاملی و فارسی برای فهمیدن اینکه LLM چطور کار می کند: از توکن و embedding تا attention، ترنسفورمر، training و context window.",
  applicationName: "توکن چیه؟",
  authors: [{ name: "Ehsan Mahmoudi" }],
  alternates: {
    canonical: "/",
    languages: {
      fa: "/",
      en: "/en",
      "x-default": "/",
    },
  },
  keywords: [
    "LLM",
    "توکن",
    "توکنایزر",
    "Embedding",
    "Attention",
    "Transformer",
    "هوش مصنوعی",
    "یادگیری ماشین",
    "آموزش LLM",
  ],
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: "/",
    siteName: "توکن چیه؟",
    title: "توکن چیه؟ | راهنمای تعاملی LLM",
    description:
      "از توکن و embedding تا attention، ترنسفورمر و context window — قدم به قدم و تعاملی.",
  },
  twitter: {
    card: "summary_large_image",
    title: "توکن چیه؟ | راهنمای تعاملی LLM",
    description:
      "از توکن و embedding تا attention، ترنسفورمر و context window — قدم به قدم و تعاملی.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f6fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=d?'dark':'light';}catch(e){}})();`;

export default function FaRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={vazirmatn.variable}
      suppressHydrationWarning
    >
      <body className="min-h-dvh bg-bg text-ink">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <SiteHeader lang="fa" />
        {children}
      </body>
    </html>
  );
}
