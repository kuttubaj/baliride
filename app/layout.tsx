import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BaliRide — Premium Scooter Rental in Bali",
  description:
    "Rent premium scooters in Bali. Same-day delivery, no deposit required. Honda PCX 160, Yamaha NMAX, Honda ADV 160 and more. Trusted by 500+ riders.",
  keywords: "scooter rental Bali, motorbike rental Bali, Honda PCX Bali, Yamaha NMAX Bali, Bali transportation",
  openGraph: {
    title: "BaliRide — Premium Scooter Rental in Bali",
    description: "Fast delivery. Trusted service. Ride Bali freely.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
