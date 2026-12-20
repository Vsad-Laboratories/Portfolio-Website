import type { Metadata, Viewport } from "next";
import { Archivo, Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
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

const SITE_URL = "https://vsad-portfolio.vsad-pvt.workers.dev";
const SITE_TITLE = "VsadLabs — Hard systems, built from first principles";
const SITE_DESCRIPTION =
  "VsadLabs is the one-person R&D lab of VSAD — Vortex Systems and Defenses. Fifteen divisions, eight public projects, and thirty-plus private builds across systems, AI, security, aerospace, and product.";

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
    "Rust",
    "C++",
    "AI",
    "spiking neural networks",
    "compiler design",
    "cybersecurity",
    "portfolio",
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
        alt: "VsadLabs — Hard systems, built from first principles.",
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
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const BOOT_SCRIPT = `(function(){try{var d=document.documentElement;var skip=false;try{skip=!!sessionStorage.getItem("vsad-booted")}catch(e){}if(skip||window.matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("skip-boot")}}catch(e){document.documentElement.classList.add("skip-boot")}})();`;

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
    "Cybersecurity",
    "Aerospace mathematics",
    "Product architecture",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`dark ${archivo.variable} ${geist.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body className="bg-black font-sans text-[var(--ink)] antialiased">{children}</body>
    </html>
  );
}
