import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import { Roboto } from "next/font/google";
import "./globals.css";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";

const halant = Halant({
  variable: "--font-halant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
});

export const metadata: Metadata = {
  title: "Chickana Restaurant - Authentic Grilled Chicken in Abu Dhabi",
  description: "Discover authentic grilled chicken and Arabic cuisine at Chickana Restaurant in Al Zahiyah, Abu Dhabi. Fresh ingredients, bold flavors. Dine-in, drive-through, and delivery available. Call 055 808 0936.",
  keywords: "grilled chicken Abu Dhabi, Arabic restaurant Al Zahiyah, shawarma, mezze, Middle Eastern cuisine, restaurant Abu Dhabi",
  openGraph: {
    title: "Chickana Restaurant - Grilled Chicken & Arabic Cuisine",
    description: "Experience authentic grilled chicken and traditional Arabic dishes at Chickana Restaurant in Abu Dhabi.",
    url: "https://chickana.ae",
    siteName: "Chickana Restaurant",
    images: [
      {
        url: "http://img.b2bpic.net/free-photo/cafe-with-burning-candles-tables_140725-7784.jpg",
        alt: "Chickana Restaurant signature grilled chicken",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chickana Restaurant - Grilled Chicken & Arabic Cuisine",
    description: "Authentic grilled chicken and Arabic dishes in Al Zahiyah, Abu Dhabi",
    images: ["http://img.b2bpic.net/free-photo/cafe-with-burning-candles-tables_140725-7784.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body
          className={`${halant.variable} ${inter.variable} ${roboto.variable} antialiased`}
        >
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