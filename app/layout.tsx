import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter-tight",
  display: "swap",
});

const SITE_URL = "https://numio-finance.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Numio — Modern Finance Platform for Growing Teams",
    template: "%s — Numio",
  },
  description:
    "Numio is a modern finance platform that gives teams clarity and control. Manage spending, automate scheduled payments, and reconcile every transaction in real time.",
  keywords: [
    "finance platform",
    "fintech",
    "business banking",
    "payments",
    "expense management",
    "reconciliation",
  ],
  authors: [{ name: "Paliy" }],
  creator: "Paliy",
  applicationName: "Numio",
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Numio",
    title: "Numio — Modern Finance Platform for Growing Teams",
    description:
      "Clarity and control over every transaction. Manage spending, automate payments, and reconcile in real time with Numio.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Numio — Modern Finance Platform for Growing Teams",
    description:
      "Clarity and control over every transaction. Manage spending, automate payments, and reconcile in real time with Numio.",
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={interTight.variable}>
      <body>
        <noscript>
          <style
            dangerouslySetInnerHTML={{
              __html: ".reveal{opacity:1 !important;transform:none !important}",
            }}
          />
        </noscript>
        {children}
      </body>
    </html>
  );
}
