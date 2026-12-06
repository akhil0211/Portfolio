import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "./globals.css";
import { contact, profile, site, socials } from "@/data/portfolio";
import { Providers } from "@/components/effects/Providers";
import { Background } from "@/components/effects/Background";
import { ScrollProgress } from "@/components/effects/ScrollProgress";
import { Preloader } from "@/components/effects/Preloader";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: `${site.name} Portfolio`,
  authors: [{ name: site.name }],
  keywords: ["Akhil Yuvraj", "MBA", "Finance", "Marketing", "Equity Research", "Financial Modelling", "Lovely Professional University", "Portfolio"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: `${site.name} — Portfolio`,
    title: site.title,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#080F1F" },
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
  ],
  width: "device-width",
  initialScale: 1,
};

// Runs before paint to avoid a theme flash. Dark is the default.
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='light')document.documentElement.classList.remove('dark')}catch(e){}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  url: site.url,
  image: `${site.url}${profile.photo}`,
  email: `mailto:${contact.email}`,
  jobTitle: "MBA Student — Finance & Marketing",
  alumniOf: { "@type": "CollegeOrUniversity", name: "Lovely Professional University" },
  address: { "@type": "PostalAddress", addressLocality: "Azamgarh", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
  sameAs: [socials.linkedin],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="grain">
        <Providers>
          <Preloader />
          <ScrollProgress />
          <Background />
          <Navbar />
          <main id="main">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
