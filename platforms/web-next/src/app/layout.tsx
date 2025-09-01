import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "../styles/main.scss"


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const appName = process.env.NEXT_PUBLIC_APP_NAME || "JW OTT Webapp";
const appShortName = process.env.NEXT_PUBLIC_APP_SHORT_NAME || "JW OTT";
const appDescription = process.env.NEXT_PUBLIC_APP_DESCRIPTION || "JW OTT Webapp is an open-source, dynamically generated video website.";
const googleVerification = process.env.NEXT_PUBLIC_APP_GOOGLE_SITE_VERIFICATION_ID;
const appleItunesApp = process.env.NEXT_PUBLIC_APP_APPLE_ITUNES_APP;

export const metadata: Metadata = {
  title: appName,
  description: appDescription,
  themeColor: "#DD0000",
  applicationName: appShortName,
  icons: {
    icon: [
      { url: "/images/icons/pwa-16x16.png", sizes: "16x16" },
      { url: "/images/icons/pwa-32x32.png", sizes: "32x32" },
      { url: "/images/icons/pwa-64x64.png", sizes: "64x64" },
      { url: "/images/icons/pwa-96x96.png", sizes: "96x96" },
      { url: "/images/icons/pwa-144x144.png", sizes: "144x144" },
      { url: "/images/icons/pwa-160x160.png", sizes: "160x160" },
      { url: "/images/icons/pwa-192x192.png", sizes: "192x192" },
      { url: "/images/icons/pwa-196x196.png", sizes: "196x196" },
    ],
    apple: [
      { url: "/images/icons/apple-touch-icon-60x60.png", sizes: "60x60" },
      { url: "/images/icons/apple-touch-icon-72x72.png", sizes: "72x72" },
      { url: "/images/icons/apple-touch-icon-76x76.png", sizes: "76x76" },
      { url: "/images/icons/apple-touch-icon-114x114.png", sizes: "114x114" },
      { url: "/images/icons/apple-touch-icon-120x120.png", sizes: "120x120" },
      { url: "/images/icons/apple-touch-icon-144x144.png", sizes: "144x144" },
      { url: "/images/icons/apple-touch-icon-152x152.png", sizes: "152x152" },
      { url: "/images/icons/apple-touch-icon-180x180.png", sizes: "180x180" },
    ],
  },
  verification: {
    google: googleVerification,
  },
  other: (() => {
    const other: Record<string, string | number | (string | number)[]> = {};
    if (appleItunesApp) {
      other["apple-itunes-app"] = `app-id=${appleItunesApp}`;
    }
    return other;
  })(),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        {(() => {
          const gtmId = process.env.NEXT_PUBLIC_APP_GTM_TAG_ID || process.env.APP_GTM_TAG_ID;
          if (!gtmId) return null;
          return (
            <>
              <Script id="gtm" strategy="afterInteractive">
                {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`}
              </Script>
              <noscript>
                <iframe
                  src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
                  height="0"
                  width="0"
                  style={{ display: 'none', visibility: 'hidden' }}
                />
              </noscript>
            </>
          );
        })()}
        {children}
      </body>
    </html>
  );
}
