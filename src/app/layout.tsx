import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Rajdhani } from "next/font/google";
import { FontSwitcher } from "@/components/FontSwitcher";
import "./globals.css";

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#516fc7" },
    { media: "(prefers-color-scheme: dark)", color: "#516fc7" },
  ],
};

export const metadata: Metadata = {
  title: "Brunst Studios | Bringing together the world’s creative diversity",
  description:
    "Brunst Studios is home to a world of creative fields—bringing together brands, interiors, authors, and athletes under a single visionary creative agency.",
  metadataBase: new URL("https://brunst.studios"),
  openGraph: {
    title: "Brunst Studios | Bringing together the world’s creative diversity",
    description:
      "Brunst Studios is home to a world of creative fields—bringing together brands, interiors, authors, and athletes under a single visionary creative agency.",
    siteName: "Brunst Studios",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brunst Studios | Bringing together the world’s creative diversity",
    description:
      "Brunst Studios is home to a world of creative fields—bringing together brands, interiors, authors, and athletes under a single visionary creative agency.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${rajdhani.variable} h-full`} suppressHydrationWarning>
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,600&display=swap"
          rel="stylesheet"
        />
        <Script id="subsite-init" strategy="beforeInteractive">
          {`if(location.pathname.startsWith('/interiors')){document.documentElement.dataset.subsite='interiors';}`}
        </Script>
        <meta name="theme-color" content="#516fc7" />
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#516fc7" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#516fc7" />
        <meta name="msapplication-navbutton-color" content="#516fc7" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        {/* Meta Pixel Code */}
        <script
          id="fb-pixel"
          dangerouslySetInnerHTML={{
            __html: `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '2305266306980616');
fbq('track', 'PageView');
`,
          }}
        />
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=2305266306980616&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* End Meta Pixel Code */}
      </head>
      <body className="min-h-full antialiased">
        {children}
        <FontSwitcher />
      </body>
    </html>
  );
}
