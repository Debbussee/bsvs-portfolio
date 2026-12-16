import type { Metadata } from "next";
import { B612, B612_Mono, Architects_Daughter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const b612 = B612({
  variable: "--font-b612",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const b612Mono = B612_Mono({
  variable: "--font-b612-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const architectsDaughter = Architects_Daughter({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: ["400"],
});

const cormorantSig = Cormorant_Garamond({
  variable: "--font-sig",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["italic"],
});

export const metadata: Metadata = {
  title: "Be Still Visual Studio LLC — The Zero Mandate Engine",
  description:
    "Deterministic light transport, real contact geometry, and code-driven blocking engineered in Dallas, Texas by Be Still Visual Studio LLC.",
  keywords: [
    "Be Still Visual Studio",
    "Zero Mandate Engine",
    "forensic realism",
    "deterministic rendering",
    "hybrid cinema",
    "Dallas Texas",
  ],
  openGraph: {
    title: "Be Still Visual Studio LLC — The Zero Mandate Engine",
    description:
      "Light as evidence. Shadow as structure. Deterministic visual systems engineered in Dallas, Texas.",
    url: "https://bestillvisualstudio.com",
    siteName: "Be Still Visual Studio LLC",
    images: [
      {
        url: "/ella_editorial_bsvs_220001.png",
        width: 1200,
        height: 630,
        alt: "Be Still Visual Studio LLC — The Zero Mandate Engine",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${b612.variable} ${b612Mono.variable} ${architectsDaughter.variable} ${cormorantSig.variable} scroll-smooth`}
    >
      <body className="drafting-table antialiased">{children}</body>
    </html>
  );
}
