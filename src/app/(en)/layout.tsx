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
  title: "What’s a Token? | An interactive guide to how LLMs work",
  description:
    "A friendly, interactive guide to how LLMs actually work: from tokens and embeddings to attention, Transformers, training, and context windows.",
  applicationName: "What’s a Token?",
  authors: [{ name: "Ehsan Mahmoudi" }],
  alternates: {
    canonical: "/en",
    languages: {
      fa: "/",
      en: "/en",
      "x-default": "/",
    },
  },
  keywords: [
    "LLM",
    "token",
    "tokenizer",
    "Embedding",
    "Attention",
    "Transformer",
    "artificial intelligence",
    "machine learning",
    "how LLMs work",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/en",
    siteName: "What’s a Token?",
    title: "What’s a Token? | An interactive guide to how LLMs work",
    description:
      "From tokens and embeddings to attention, Transformers, and context windows — step by step and interactive.",
  },
  twitter: {
    card: "summary_large_image",
    title: "What’s a Token? | An interactive guide to how LLMs work",
    description:
      "From tokens and embeddings to attention, Transformers, and context windows — step by step and interactive.",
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

export default function EnRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={vazirmatn.variable}
      suppressHydrationWarning
    >
      <body className="min-h-dvh bg-bg text-ink">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <SiteHeader lang="en" />
        {children}
      </body>
    </html>
  );
}
