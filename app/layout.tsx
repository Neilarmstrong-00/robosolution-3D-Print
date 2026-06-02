import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron" });

export const metadata: Metadata = {
  metadataBase: new URL("https://robosolutions.com"),
  title: "Robo Solutions - 3D Printing & Prototyping",
  description: "High quality 3D printing and rapid prototyping services by Robo Solutions.",
  icons: {
    icon: "/logo/favicon.png",
  },
  openGraph: {
    title: "Robo Solutions - 3D Printing",
    description: "High quality 3D printing and rapid prototyping services.",
    siteName: "Robo Solutions",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "Robo Solutions Preview Image",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Robo Solutions - 3D Printing",
    description: "High quality 3D printing and rapid prototyping services.",
    images: ["/opengraph-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${orbitron.variable} font-sans bg-robo-dark text-robo-text antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
