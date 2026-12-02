import type { Metadata, Viewport } from "next";
import { Geist, Inter } from "next/font/google";
import "./globals.css";
import ServiceWorkerRegistration from "@/components/worker/service-worker";
import JsonLd from "@/components/seo/json-ld";
import { DESCRIPTION, SITE_NAME, SITE_URL, TITLE } from "@/lib/site";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0f172a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  applicationName: `${SITE_NAME} Portfolio`,
  keywords: [
    "Sushank Ghimire",
    "full-stack developer",
    "software developer Nepal",
    "web developer Kathmandu",
    "React developer",
    "Next.js developer",
    "Node.js",
    "Python",
    "portfolio",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  generator: "Next.js",
  category: "technology",

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: [
      { url: "/icons/72x72.png", sizes: "72x72", type: "image/png" },
      { url: "/icons/192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/180x180.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.json",

  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: `${SITE_NAME} Portfolio`,
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
    emails: ["contact@ghimiresushank.com.np"],
  },

  twitter: {
    card: "summary_large_image",
    site: "@ghimire_sushank",
    creator: "@ghimire_sushank",
    title: TITLE,
    description: DESCRIPTION,
  },

  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: "black-translucent",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${inter.variable} h-full antialiased bg-background`}
    >
      <body className="min-h-screen w-full overflow-x-hidden bg-background text-foreground">
        <Analytics />
        <ServiceWorkerRegistration />
        {children}
        <SpeedInsights />
        <JsonLd />
      </body>
    </html>
  );
}
