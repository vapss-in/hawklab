import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/sonner";
import ScrollProgress from "@/components/ui/ScrollProgress";
import FloatingActions from "@/components/layout/FloatingActions";
import PageTransition from "@/components/layout/PageTransition";
import "./globals.css";

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL("https://hawklab.in"),
  title: {
    default: "HawkLab — Sharp Tech. Swift Solutions.",
    template: "%s | HawkLab",
  },
  description:
    "HawkLab offers laptop repair, IT support, CCTV installation, software development, automation and cloud services in Coimbatore, Tamil Nadu.",
  keywords: [
    "IT support Coimbatore",
    "laptop repair Coimbatore",
    "CCTV installation Tamil Nadu",
    "AMC services",
    "software development Coimbatore",
    "server setup",
    "automation services India",
    "HawkLab",
  ],
  openGraph: {
    url: "https://hawklab.in",
    siteName: "HawkLab",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "HawkLab",
  url: "https://hawklab.in",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Coimbatore",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  serviceType: [
    "Laptop Repair",
    "IT Support",
    "CCTV Installation",
    "Software Development",
    "Automation",
    "Cloud Services",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${syne.variable} ${dmSans.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        {/* ✅ FIXED: Theme initialization script - prevents FOUC on page load/refresh */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const theme = localStorage.getItem('hawklab-theme') || 'dark';
                  document.documentElement.className = theme;
                } catch (e) {
                  document.documentElement.className = 'dark';
                }
              })();
            `,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="antialiased overflow-x-hidden"
        style={{ fontFamily: "var(--font-dm-sans, system-ui)" }}
      >
        {/* ✅ FIXED: overflow-x-hidden prevents horizontal scroll on mobile 375px */}
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange={false}
          storageKey="hawklab-theme"
        >
          <ScrollProgress />
          <PageTransition>
            {children}
          </PageTransition>
          <FloatingActions />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                color: '#ffffff',
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
