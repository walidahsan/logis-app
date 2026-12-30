import type { Metadata, Viewport } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import { CookieConsent } from "./components/cookie-consent";
import { Cursor } from "./components/cursor";
import { site } from "./site";
import "./globals.css";

const display = Red_Hat_Display({
  variable: "--font-red-hat-display",
  subsets: ["latin"],
});

const text = Red_Hat_Text({
  variable: "--font-red-hat-text",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${site.name} | House, furniture and office removals across the UK`,
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: "#050b18",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${display.variable} ${text.variable} antialiased`}
    >
      <body>
        {children}
        <CookieConsent />
        <Cursor />
      </body>
    </html>
  );
}
