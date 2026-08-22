import { Open_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import PageTransition from "@/components/PageTransition";
import CustomCursor from "@/components/CustomCursor";
import Script from "next/script";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-openSans",
});

export const metadata = {
  title: "Nermeen Fares | Front-End Developer",
  description: "Nermeen Fares Portfolio - Front-End Web Developer specializing in React and Next.js",
  keywords: ["front-end developer", "React developer", "Next.js developer", "web developer", "portfolio", "Nermeen Fares", "Egypt", "TypeScript", "JavaScript"],
  authors: [{ name: "Nermeen Fares" }],
  creator: "Nermeen Fares",
  metadataBase: new URL("https://nermeen-fares2000.vercel.app"),
  openGraph: {
    title: "Nermeen Fares | Front-End Developer",
    description: "Front-End Web Developer specializing in React, Next.js, and TypeScript. Building fast, polished web experiences.",
    url: "https://nermeen-fares2000.vercel.app",
    siteName: "Nermeen Fares",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Nermeen Fares Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nermeen Fares | Front-End Developer",
    description: "Front-End Web Developer specializing in React, Next.js, and TypeScript.",
    images: ["/og-image.png"],
    creator: "@nermeenfares",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://nermeen-fares2000.vercel.app" },
  icons: { icon: "/favicon.svg", type: "image/svg+xml" },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Nermeen Fares",
    url: "https://nermeen-fares2000.vercel.app",
    image: "/assets/nermo.png",
    jobTitle: "Front-End Web Developer",
    description: "Front-End Web Developer specializing in React, Next.js, and TypeScript.",
    sameAs: [
      "https://github.com/nermeenfares",
      "https://www.linkedin.com/in/nermeen-fares",
      "https://gitlab.com/nermeenfares",
    ],
    knowsAbout: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Front-End Development"],
    email: "nermen.morgan99@gmail.com",
    address: { "@type": "PostalAddress", addressLocality: "Giza", addressCountry: "Egypt" },
  };

  return (
    <html lang="en" className="scroll-smooth">
      <body className={openSans.variable}>
        <Script id="json-ld" type="application/ld+json" strategy="beforeInteractive">
          {JSON.stringify(jsonLd)}
        </Script>
        <CustomCursor />
        <Header />
        <PageTransition>
          <main className="pt-16 min-h-screen">
            {children}
          </main>
        </PageTransition>
      </body>
    </html>
  );
}
