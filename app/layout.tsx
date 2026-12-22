import type { Metadata } from "next";
import { Nunito_Sans, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Gurukul Study Park | A Home Away From Home | Gorakhpur",
  description:
    "Discover Gurukul Study Park in Gorakhpur, a caring student hostel for children from KG to Class 12, offering a family-like environment, study facilities, healthy food, activities and responsible supervision.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Gurukul Study Park",
    "student hostel Gorakhpur",
    "children hostel KG to Class 12 Gorakhpur",
    "residential hostel Sainik Kunj Nanda Nagar Kunraghat",
    "safe student hostel Gorakhpur",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Gurukul Study Park",
    title: "Gurukul Study Park | A Home Away From Home | Gorakhpur",
    description:
      "A caring student residential hostel in Gorakhpur for children from KG to Class 12 — where children learn, play, grow and feel loved.",
    images: [
      {
        url: "/images/real/hero-excursion-group.jpg",
        width: 1280,
        height: 960,
        alt: "Gurukul Study Park students and caretakers in Gorakhpur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gurukul Study Park | A Home Away From Home | Gorakhpur",
    description:
      "A caring student residential hostel in Gorakhpur for children from KG to Class 12.",
    images: ["/images/real/hero-excursion-group.jpg"],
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
      className={`${plusJakartaSans.variable} ${nunitoSans.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#FFF9F0] text-[#263238] selection:bg-[#226B50] selection:text-white">
        {children}
      </body>
    </html>
  );
}
