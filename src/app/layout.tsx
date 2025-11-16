import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { ClientLayout } from "./client-layout";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Otter Cybertech | Cybersecurity Made Simple for Growing Businesses",
  description:
    "We protect your digital assets so you can focus on what you do best. 24/7 threat monitoring, employee training, and expert cybersecurity services.",
  keywords:
    "cybersecurity, threat monitoring, data protection, security training, business security",
  authors: [{ name: "Otter Cybertech" }],
  creator: "Otter Cybertech",
  publisher: "Otter Cybertech",
  metadataBase: new URL("https://ottercybertech.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ottercybertech.com",
    title: "Otter Cybertech | Cybersecurity Made Simple",
    description:
      "Professional cybersecurity services for growing businesses. 24/7 monitoring, training, and expert guidance.",
    siteName: "Otter Cybertech",
  },
  twitter: {
    card: "summary_large_image",
    title: "Otter Cybertech | Cybersecurity Made Simple",
    description: "Professional cybersecurity services for growing businesses.",
    creator: "@ottercybertech",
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
    <html lang="en">
      <head>
        {/* Plausible Analytics - Privacy-friendly */}
        <Script
          defer
          data-domain="ottercybertech.com"
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
        {/* Prevent hydration errors from browser extensions */}
        <Script id="prevent-hydration-mismatch" strategy="beforeInteractive">
          {`
            // Prevent browser extensions from causing hydration errors
            (function() {
              // Store original body attributes before any extensions can modify them
              if (typeof window !== 'undefined') {
                window.__originalBodyAttributes = {};
                
                // Override setAttribute to track extension modifications
                const originalSetAttribute = Element.prototype.setAttribute;
                Element.prototype.setAttribute = function(name, value) {
                  if (this.tagName === 'BODY' && name.includes('shortcut')) {
                    // Skip extension-related attributes to prevent hydration errors
                    return;
                  }
                  return originalSetAttribute.call(this, name, value);
                };
              }
            })();
          `}
        </Script>
      </head>
      <body
        className={`${inter.className} antialiased`}
        suppressHydrationWarning={true}>
        <ClientLayout>
          <main>{children}</main>
        </ClientLayout>
      </body>
    </html>
  );
}
