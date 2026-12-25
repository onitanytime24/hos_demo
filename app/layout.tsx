import type { Metadata } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sahyadri Care Polyclinic & Nursing Home | Pune | Maharashtra Clinical Establishments Act 2026 Compliant",
  description: "Multispecialty clinic and nursing home in Pune, Maharashtra. 100% compliant with Maharashtra Clinical Establishments (Registration and Regulation) Bill, 2026. Transparent trilingual rates, 24/7 emergency care, and expert doctors.",
  keywords: "Sahyadri Care, Pune Nursing Home, Maharashtra Clinical Establishments Bill 2026, Transparent Rate Card, OPD, Emergency Care, MMC Registered Doctors",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${notoSansDevanagari.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalClinic",
              "name": "Sahyadri Care Polyclinic & Nursing Home",
              "alternateName": "सह्याद्री केअर पॉलीक्लिनिक आणि नर्सिंग होम",
              "image": "https://sahyadricare.demo/logo.png",
              "telephone": "+919876543210",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Plot 14, Near Bremen Chowk, Aundh",
                "addressLocality": "Pune",
                "addressRegion": "Maharashtra",
                "postalCode": "411007",
                "addressCountry": "IN"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 18.5590,
                "longitude": 73.8140
              },
              "url": "https://sahyadricare.demo",
              "paymentAccepted": "Cash, Credit Card, UPI, Insurance",
              "priceRange": "₹₹",
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday"
                ],
                "opens": "00:00",
                "closes": "23:59"
              }
            })
          }}
        />
      </head>
      <body className="font-sans antialiased text-slate-900 bg-slate-50 selection:bg-teal-500 selection:text-white pb-20 md:pb-0">
        {children}
      </body>
    </html>
  );
}
