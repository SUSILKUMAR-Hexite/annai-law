import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import SecretCmsTrigger from "@/components/SecretCmsTrigger";
import ScrollAnimations from "@/components/ScrollAnimations";
import { JsonLd, INSTITUTION_SCHEMA } from "@/components/JsonLd";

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

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://annaicollegeoflaw.com";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Annai College of Law | BCI Approved Law College in Kumbakonam, Tamil Nadu",
    template: "%s | Annai College of Law",
  },
  description:
    "Annai College of Law in Kovilacheri, Kumbakonam is a premier Bar Council of India (BCI) approved institution affiliated with Tamil Nadu Dr. Ambedkar Law University. Offering 5-Year B.A. LL.B. and 3-Year LL.B. degree programmes.",
  keywords: [
    "Annai College of Law",
    "Law College in Kumbakonam",
    "Best Law College in Tamil Nadu",
    "BCI Approved Law College",
    "Ambedkar Law University Affiliated College",
    "5 Year BA LLB Tamil Nadu",
    "3 Year LLB Law College Thanjavur",
    "Top Law Colleges in Thanjavur District",
    "Moot Court Law College Tamil Nadu",
    "Legal Aid Cell Kumbakonam",
    "Law Admissions Tamil Nadu 2026",
  ],
  authors: [{ name: "Annai College of Law", url: baseUrl }],
  creator: "Annai College of Law",
  publisher: "Annai College of Law",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/images/logo-icon.png",
    shortcut: "/images/logo-icon.png",
    apple: "/images/logo-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: baseUrl,
    siteName: "Annai College of Law",
    title: "Annai College of Law | BCI Approved Law College in Kumbakonam, Tamil Nadu",
    description:
      "Bar Council of India (BCI) approved law institution in Kovilacheri, Kumbakonam, affiliated with TNDALU, offering 5-Year B.A. LL.B. and 3-Year LL.B. degrees.",
    images: [
      {
        url: "/images/logo.png",
        width: 1200,
        height: 630,
        alt: "Annai College of Law Logo & Campus",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Annai College of Law | Premier BCI Approved Law College",
    description:
      "BCI Approved & TNDALU Affiliated Law College offering 5-Year & 3-Year Degree Programmes in Kumbakonam, Tamil Nadu.",
    images: ["/images/logo.png"],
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
      <head>
        <JsonLd data={INSTITUTION_SCHEMA} />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        {/* NoPaperForms Dynamic Tracking Code (DTC) */}
        <Script id="npf-tracker" strategy="afterInteractive">
          {`
            var npf_d='https://admission.annaicolleges.com';
            var npf_c='6948';
            var npf_m='1';
            var s=document.createElement("script");
            s.type="text/javascript";
            s.async=true;
            s.src="https://track.nopaperforms.com/js/track.js";
            document.body.appendChild(s);
          `}
        </Script>

        {/* NoPaperForms Popup Widget Script */}
        <Script
          src="https://in4cdn.npfs.co/js/widget/npfwpopup.js"
          strategy="afterInteractive"
        />
        <Script id="npf-popup-init" strategy="afterInteractive">
          {`
            window.addEventListener('load', function() {
              if (typeof NpfWidgetsInit !== 'undefined') {
                let npfWd42233417c945f8b51ec2c32bdf74b76 = new NpfWidgetsInit({
                  "widgetId":"d42233417c945f8b51ec2c32bdf74b76",
                  "baseurl":"widgets.in4.nopaperforms.com",
                  "formTitle":"Online Admission Application",
                  "titleColor":"#1B315B",
                  "backgroundColor":"#FAF8F5",
                  "iframeHeight":"550px",
                  "buttonbgColor":"#C5A059",
                  "buttonTextColor":"#FFF"
                });
              }
            });
          `}
        </Script>

        <ScrollAnimations />
        {children}
        <SecretCmsTrigger />
      </body>
    </html>
  );
}
