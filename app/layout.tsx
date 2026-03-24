import type { Metadata } from "next";
import { Noto_Sans } from "next/font/google";
import "./globals.css"; // Global styles

const notoSans = Noto_Sans({
  subsets: ["latin"],
  variable: "--font-noto-sans",
});

export const metadata: Metadata = {
  title: "Slam Dunk",
  description: "Basketball store",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${notoSans.variable} font-sans bg-[#1f1f1f] text-white antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
