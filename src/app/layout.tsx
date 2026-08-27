import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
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
                  "formTitle":"Enquiry Form",
                  "titleColor":"#0B132B",
                  "backgroundColor":"#FAF8F5",
                  "iframeHeight":"500px",
                  "buttonbgColor":"#C5A059",
                  "buttonTextColor":"#FFF"
                });
              }
            });
          `}
        </Script>

        {children}
        <SecretCmsTrigger />
      </body>
    </html>
  );
}
