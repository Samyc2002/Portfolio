import { Inter, Instrument_Serif } from "next/font/google";
import Navbar from "@/components/site/navbar";
import ScrollProgress from "@/components/site/scroll-progress";
import ScrollAmbience from "@/components/site/scroll-ambience";
import { Toaster } from "@/components/ui/sonner";
import { profile } from "@/lib/data";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata = {
  title: "Samriddha Chattopadhyay | Software Engineer",
  description:
    "Full-stack engineer at PayPal. I build fast, reliable products across payments, cloud security, and real-time collaboration.",
  keywords: [
    "Samriddha Chattopadhyay",
    "Software Engineer",
    "Full Stack Developer",
    "PayPal",
    "React",
    "Next.js",
    "TypeScript",
    "Portfolio",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    title: "Samriddha Chattopadhyay | Software Engineer",
    description:
      "Full-stack engineer at PayPal building fast, reliable products across payments, cloud security, and real-time collaboration.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: "Samriddha Chattopadhyay | Software Engineer",
    description:
      "Full-stack engineer at PayPal building fast, reliable products across payments, cloud security, and real-time collaboration.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport = {
  themeColor: "#060608",
  colorScheme: "dark",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  worksFor: { "@type": "Organization", name: profile.company },
  email: `mailto:${profile.email}`,
  url: "/",
  sameAs: [profile.github, profile.linkedin, profile.x, profile.instagram, profile.medium],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Indian Institute of Technology, Dharwad",
  },
  knowsAbout: [
    "Full-stack development",
    "Cloud security",
    "Distributed systems",
    "React",
    "Next.js",
    "TypeScript",
    "Rust",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${instrumentSerif.variable} font-sans`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-[var(--lime)] focus:px-5 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <ScrollAmbience />
        <Navbar />
        <main id="main">{children}</main>
        <div className="noise-overlay" aria-hidden="true" />
        <Toaster
          theme="dark"
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#111114",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#f4f4ef",
            },
          }}
        />
      </body>
    </html>
  );
}
