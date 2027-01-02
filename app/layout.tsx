import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

const title = "Htut Wai Phyo - Senior Product Engineer";
const description =
  "Senior Product Engineer based in Thailand with 5+ years of professional experience. Accessibility advocate and tech speaker.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.htutwaiphyo.pro/"),
  title,
  description,
  openGraph: { title, description, url: "/", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={inter.className}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
