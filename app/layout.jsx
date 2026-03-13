import { Open_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import PageTransition from "@/components/PageTransition";
import StairTransition from "@/components/StairTransition";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-openSans",
});

export const metadata = {
  title: "Nermeen Fares",
  description: "Nermeen Fares Portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={openSans.variable}>
        <Header />
        <StairTransition />
        <PageTransition>
          <div className="pt-16">
            {children}
          </div>
        </PageTransition>
      </body>
    </html>
  );
}
