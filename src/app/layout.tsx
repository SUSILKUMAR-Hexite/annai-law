import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SecretCmsTrigger from "@/components/SecretCmsTrigger";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Annai College of Law | Quality Education for Today and Tomorrow",
  description:
    "Annai College of Law - Bar Council of India Approved. Offering 5-Year B.A., LL.B. (Hons.), B.Com., LL.B. (Hons.), and 3-Year LL.B. programmes in Tamil Nadu, India.",
  icons: {
    icon: "/images/logo-icon.png",
    shortcut: "/images/logo-icon.png",
    apple: "/images/logo-icon.png",
  },
  openGraph: {
    title: "Annai College of Law",
    description:
      "Quality Education for Today and Tomorrow - Bar Council of India Approved",
    images: [{ url: "/images/logo.png" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <SecretCmsTrigger />
      </body>
    </html>
  );
}
