import type { Metadata } from "next";
import { Inter, Manrope, Playfair_Display } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { MotionConfigProvider } from "@/components/ui/MotionConfigProvider";
import { COMPANY } from "@/data/company";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${COMPANY.name} | ${COMPANY.principal.fullTitle} — ${COMPANY.principal.designation}`,
    template: `%s | ${COMPANY.name} — Engineering & Design`,
  },
  description:
    "GRG is a structural engineering, architectural planning, and licensed surveying consultancy led by G.R. Gowtham, M.E. in Thanjavur, Tamil Nadu, India.",
  keywords: [
    "GRG",
    "G.R. Gowtham",
    "Structural Engineer Thanjavur",
    "Licensed Surveyor Thanjavur",
    "Architectural Planning",
    "Building Estimation and Elevation",
    "Structural Design",
    "Tracing and Blueprint",
    "Engineering Training Programs",
  ],
  openGraph: {
    title: `${COMPANY.name} — Structural Engineering & Architectural Design`,
    description:
      "Led by G.R. Gowtham, M.E., Structural Engineer & Licensed Surveyor in Thanjavur, India. Fostering Creativity through planning, structural design, and precision engineering.",
    type: "website",
    locale: "en_IN",
    siteName: COMPANY.name,
    images: [
      {
        url: "/images/grg-logo.jpg",
        width: 1024,
        height: 775,
        alt: `${COMPANY.name} — ${COMPANY.tagline}`,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-charcoal text-ivory font-sans">
        <MotionConfigProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-bronze focus:text-charcoal focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:uppercase focus:tracking-widest"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionConfigProvider>
      </body>
    </html>
  );
}
