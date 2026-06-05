import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Poppins } from "next/font/google";



export const metadata: Metadata = {
  title: 'Royal Taste Restaurant - Fine Indian Dining Experience',
  description: 'Experience exquisite Indian cuisine at Royal Taste Restaurant. Fresh food, great ambiance, and the best dining experience. Book your table today!',
  openGraph: {
    "title": "Royal Taste Restaurant - Fine Indian Dining Experience",
    "description": "Experience exquisite Indian cuisine at Royal Taste Restaurant. Fresh food, great ambiance, and the best dining experience. Book your table today!",
    "url": "https://www.royaltaste.com",
    "siteName": "Royal Taste Restaurant",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/restaurant-hall-with-turquoise-chairs-white-walls-french-windows-curtains_140725-8450.jpg",
        "alt": "Luxurious restaurant interior"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Royal Taste Restaurant - Fine Indian Dining Experience",
    "description": "Experience exquisite Indian cuisine at Royal Taste Restaurant. Fresh food, great ambiance, and the best dining experience. Book your table today!",
    "images": [
      "http://img.b2bpic.net/free-photo/restaurant-hall-with-turquoise-chairs-white-walls-french-windows-curtains_140725-8450.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${poppins.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
