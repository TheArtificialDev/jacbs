import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://jacbs.vercel.app'),
  title: {
    default: "JACBS - Journal of Advanced Computation and Business Studies",
    template: "%s | JACBS"
  },
  description: "A premier academic journal bridging computation and business studies. Advancing research at the intersection of technology and business innovation.",
  keywords: ["computation", "business studies", "academic journal", "research", "technology", "business", "innovation", "peer review"],
  authors: [{ name: "JACBS Editorial Board" }],
  creator: "Journal of Advanced Computation and Business Studies",
  publisher: "JACBS",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://jacbs.vercel.app",
    siteName: "Journal of Advanced Computation and Business Studies",
    title: "JACBS - Journal of Advanced Computation and Business Studies",
    description: "A premier academic journal bridging computation and business studies. Coming soon.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "JACBS - Journal of Advanced Computation and Business Studies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JACBS - Journal of Advanced Computation and Business Studies",
    description: "A premier academic journal bridging computation and business studies. Coming soon.",
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning={true}>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
