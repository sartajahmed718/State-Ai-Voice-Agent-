import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "State AI | Real Estate AI Voice Agent",
  description: "Never miss another property lead. State AI answers every call, qualifies buyers & sellers, books property viewings, and updates your CRM 24/7.",
  keywords: ["Real Estate AI", "Voice Agent", "AI Calling", "Automated Lead Qualification", "Property Viewing Booking", "SaaS Real Estate"],
  authors: [{ name: "State AI Team" }],
  openGraph: {
    title: "State AI | Real Estate AI Voice Agent",
    description: "Never miss another property lead. State AI answers every call, qualifies buyers & sellers, books viewings, and updates your CRM 24/7.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5, viewport-fit=cover" />
      </head>
      <body
        className={`${outfit.variable} ${jetbrainsMono.variable} antialiased min-h-screen flex flex-col bg-white text-[#0A0A0A]`}
      >
        {children}
      </body>
    </html>
  );
}
