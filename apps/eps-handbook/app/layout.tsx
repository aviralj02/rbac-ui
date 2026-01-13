import type { Metadata } from "next";
import Script from "next/script";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rbacui.com"),
  title: {
    default: "rbac-ui",
    template: "%s | rbac-ui",
  },
  description:
    "Role-driven UI & EPS framework: deterministic, tree-based access control for modern frontend apps.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "rbac-ui",
    description:
      "Role-driven UI & EPS framework: deterministic, tree-based access control for modern frontend apps.",
    url: "/",
    siteName: "rbac-ui",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "rbac-ui — Role-Driven UI & EPS Framework",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "rbac-ui",
    description:
      "Role-driven UI & EPS framework: deterministic, tree-based access control for modern frontend apps.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "rbac-ui — Role-Driven UI & EPS Framework",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} antialiased`}>
        {children}
        <Script defer src="https://assets.onedollarstats.com/stonks.js" />
      </body>
    </html>
  );
}
