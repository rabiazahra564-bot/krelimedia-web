import type { Metadata } from "next";
import "./globals.css";
import { Bebas_Neue, Outfit, Press_Start_2P, VT323 } from "next/font/google";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RetroOverlay from "@/components/RetroOverlay";
import PageTransition from "@/components/PageTransition";
import ClientAnimatedLogoIntro from "@/components/AnimatedLogoIntro"; // Import the new client wrapper
import JsonLd from "@/components/JsonLd";
import HydrationFix from "@/components/HydrationFix";
import { AccessibilityProvider } from "@/components/AccessibilityContext";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start",
  display: "swap",
});

const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-vt323",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "KRELIMEDIA — Where Strategy Meets Creativity | Digital Marketing Agency",
    template: "%s | KRELIMEDIA",
  },
  description:
    "Krelimedia is a full-service digital marketing agency. We deliver ROI-driven Meta Ads, Google Ads, social media management, video production, and growth strategies that get results.",
  keywords: [
    "digital marketing agency",
    "social media management",
    "Meta Ads",
    "Google Ads",
    "video production",
    "growth strategy",
    "branding",
    "KRELIMEDIA",
    "marketing agency Pakistan",
  ],
  authors: [{ name: "KRELIMEDIA" }],
  creator: "KRELIMEDIA",
  publisher: "KRELIMEDIA",
  metadataBase: new URL("https://krelimedia.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "KRELIMEDIA",
    title: "KRELIMEDIA — Where Strategy Meets Creativity",
    description:
      "Full-service digital marketing agency delivering ROI-driven campaigns, social media management, and creative content that grows brands.",
    url: "https://krelimedia.com",
    images: [
      {
        url: "/avatar.png",
        width: 1200,
        height: 630,
        alt: "KRELIMEDIA — Digital Marketing Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KRELIMEDIA — Where Strategy Meets Creativity",
    description:
      "Full-service digital marketing agency delivering ROI-driven campaigns, social media management, and creative content.",
    images: ["/avatar.png"],
    creator: "@krelimedia",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://krelimedia.com",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Strip browser extension attributes (e.g. bis_skin_checked) before React hydrates */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var n="bis_skin_checked";try{var o=new MutationObserver(function(){document.querySelectorAll("["+n+"]").forEach(function(e){e.removeAttribute(n)})});o.observe(document.documentElement,{attributes:true,subtree:true,attributeFilter:[n]});document.querySelectorAll("["+n+"]").forEach(function(e){e.removeAttribute(n)})}catch(e){}})();`,
          }}
        />
      </head>
      <body
        className={`${bebas.variable} ${outfit.variable} ${pressStart.variable} ${vt323.variable} ${outfit.className} antialiased bg-brand-green`}
        suppressHydrationWarning
      >
        <AccessibilityProvider>
          <HydrationFix />
          <ClientAnimatedLogoIntro /> {/* Use the client wrapper here */}
          <JsonLd />
          <RetroOverlay />
          <PageTransition />
          <CustomCursor />
          <Navbar />
          {children}
          <Footer />
        </AccessibilityProvider>
      </body>
    </html>
  );
}