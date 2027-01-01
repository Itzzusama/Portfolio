import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Contact } from "@/components/Contact";
import { Nav } from "@/components/Nav";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const jakarta = localFont({
  src: "./fonts/PlusJakartaSans.woff2",
  weight: "200 800",
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Usama Aman, mobile app and web developer",
  description:
    "I build iPhone and Android apps in React Native, websites, and fix the ones that are acting up. 50+ apps shipped.",
};

export const viewport: Viewport = { themeColor: "#130B14" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable}>
      {/* Browser extensions such as Grammarly add attributes to <body> before React starts. */}
      <body suppressHydrationWarning>
        <SmoothScroll>
          <Nav />
          {children}
          <Contact />
        </SmoothScroll>
      </body>
    </html>
  );
}
