import type { Metadata, Viewport } from "next";
import { Archivo, Geist, Geist_Mono, Instrument_Serif } from "next/font/google";

import { SITE_URL } from "@/content/profile";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const SITE_TITLE = "VsadLabs — Hard parts, built right.";
const SITE_DESCRIPTION =
  "VsadLabs is the independent R&D lab of VSAD — Vortex Systems and Defenses. Compilers, neural systems, security software, and desktop tools, built end to end.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s — VsadLabs",
  },
  description: SITE_DESCRIPTION,
  applicationName: "VsadLabs",
  authors: [{ name: "VsadLabs", url: "https://github.com/Vsad-Laboratories" }],
  creator: "VsadLabs",
  publisher: "VsadLabs",
  keywords: [
    "VsadLabs",
    "VSAD",
    "Vortex Systems and Defenses",
    "systems engineering",
    "compilers",
    "Rust",
    "C++",
    "AI",
    "spiking neural networks",
    "security software",
    "desktop software",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "VsadLabs",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "VsadLabs — Hard parts, built right.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@VsadTech",
    creator: "@VsadTech",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png", sizes: "256x256" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#060708",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "VsadLabs",
  alternateName: "VSAD — Vortex Systems and Defenses",
  jobTitle: "Owner, VSAD",
  email: "mailto:vsad.pvt@gmail.com",
  url: SITE_URL,
  sameAs: [
    "https://github.com/Vsad-Laboratories",
    "https://x.com/VsadTech",
    "https://www.youtube.com/@thevsad",
  ],
  knowsAbout: [
    "Systems engineering",
    "Compiler design",
    "Rust",
    "C++",
    "Spiking neural networks",
    "Security engineering",
    "Product architecture",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`dark ${archivo.variable} ${geist.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
