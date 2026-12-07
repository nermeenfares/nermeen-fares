import { Open_Sans, Newsreader } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Script from "next/script";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-openSans",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata = {
  title: "Nermeen Fares | Front-End Developer & Technical Consultant",
  description: "Front-End Developer specializing in React, Next.js, and TypeScript. Engineering high-performance AI platforms and enterprise web systems.",
  keywords: ["front-end developer", "React developer", "Next.js developer", "TypeScript", "web developer", "portfolio", "Nermeen Fares", "Cairo", "Egypt"],
  authors: [{ name: "Nermeen Fares" }],
  creator: "Nermeen Fares",
  metadataBase: new URL("https://nermeen-fares2000.vercel.app"),
  openGraph: {
    title: "Nermeen Fares | Front-End Developer",
    description: "Front-End Developer specializing in React, Next.js, and TypeScript. Building fast, polished web experiences.",
    url: "https://nermeen-fares2000.vercel.app",
    siteName: "Nermeen Fares",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-image.png?v=2", width: 1200, height: 630, alt: "Nermeen Fares Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nermeen Fares | Front-End Developer",
    description: "Front-End Developer specializing in React, Next.js, and TypeScript.",
    images: ["/og-image.png?v=2"],
    creator: "@nermeenfares",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://nermeen-fares2000.vercel.app" },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Nermeen Fares",
    url: "https://nermeen-fares2000.vercel.app",
    image: "/assets/nermo.png",
    jobTitle: "Front-End Web Developer & Consultant",
    description: "Front-End Web Developer specializing in React, Next.js, and TypeScript.",
    sameAs: [
      "https://github.com/nermeenfares",
      "https://www.linkedin.com/in/nermeen-fares-5aa137204/",
      "https://gitlab.com/nermeenfares",
    ],
    knowsAbout: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Front-End Architecture", "Performance"],
    email: "nermen.morgan99@gmail.com",
    address: { "@type": "PostalAddress", addressLocality: "Heliopolis, Cairo", addressCountry: "Egypt" },
  };

  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${openSans.variable} ${newsreader.variable} bg-[#fcfbf9] text-[#1c1917] selection:bg-[#f8d7ce]`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#d9532f] focus:text-white focus:rounded"
        >
          Skip to content
        </a>
        <Script id="json-ld" type="application/ld+json" strategy="beforeInteractive">
          {JSON.stringify(jsonLd)}
        </Script>
        <Header />
        <main id="main-content" className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
