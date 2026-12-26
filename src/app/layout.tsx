import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { PortfolioProvider } from "@/components/PortfolioProvider";
import { SITE_URL } from "@/data/portfolio";
import "./globals.css";

const barlowCondensed = localFont({
  src: [
    { path: "./fonts/barlow-condensed-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/barlow-condensed-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/barlow-condensed-800.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-variable.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-variable.woff2",
  weight: "400 600",
  style: "normal",
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const title = "Vaibhav Kushwaha — Software Engineer Portfolio";
const description =
  "Explore the software engineering portfolio of Vaibhav Kushwaha. Specializing in Java, Spring Boot, consistent hashing distributed caches, Kafka event streaming pipelines, and Web3 protocols. Secretary of C Square Club.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s | Vaibhav Kushwaha",
  },
  description,
  keywords: [
    "Vaibhav Kushwaha",
    "Software Engineer Portfolio",
    "Java Backend Developer",
    "Spring Boot Expert",
    "Distributed Systems Caching",
    "Kafka Ingestion Pipeline",
    "Competitive Programming LeetCode",
    "C Square Club President Secretary",
    "ProfessorAuggie",
  ],
  authors: [{ name: "Vaibhav Kushwaha", url: SITE_URL }],
  creator: "Vaibhav Kushwaha",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Vaibhav Kushwaha",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#1E1E1C" },
    { media: "(prefers-color-scheme: light)", color: "#D8CBB3" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeBootstrapScript = `
(function() {
  try {
    var savedTheme = localStorage.getItem('vk-theme');
    var theme = savedTheme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    var savedRecruiter = localStorage.getItem('vk-recruiter');
    document.documentElement.setAttribute('data-recruiter', savedRecruiter === 'true' ? 'true' : 'false');
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
    document.documentElement.setAttribute('data-recruiter', 'false');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-recruiter="false"
      suppressHydrationWarning
      className={`${barlowCondensed.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrapScript }} />
      </head>
      <body className="min-h-screen antialiased selection:bg-[var(--accent)] selection:text-[var(--accent-contrast)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[var(--accent)] focus:text-[var(--accent-contrast)] focus:px-4 focus:py-2 focus:font-mono focus:text-sm"
        >
          Skip to main content
        </a>
        <PortfolioProvider>{children}</PortfolioProvider>
      </body>
    </html>
  );
}
