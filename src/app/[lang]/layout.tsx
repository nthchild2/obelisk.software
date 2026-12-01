import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Inter, Bricolage_Grotesque, JetBrains_Mono, Cinzel } from "next/font/google";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/data/contact";
import { getDictionary, getLang, locales, pageMetadata } from "@/i18n";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["700", "900"],
});

type Params = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const lang = await getLang(params);
  const t = getDictionary(lang);
  return {
    metadataBase: new URL(SITE_URL),
    ...pageMetadata(lang, "/", { title: t.meta.siteTitle, description: t.meta.siteDescription }),
    openGraph: {
      title: t.meta.siteTitle,
      description: t.meta.ogDescription,
      url: SITE_URL,
      siteName: "Obelisk Software",
      type: "website",
      locale: lang === "es" ? "es_MX" : "en_US",
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode }> & Params) {
  const lang = await getLang(params);
  const t = getDictionary(lang);

  return (
    <html
      lang={lang}
      className={`${inter.variable} ${bricolage.variable} ${jetbrainsMono.variable} ${cinzel.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-fg font-sans">
        <Navbar lang={lang} labels={t.nav} />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer lang={lang} />
        {/* Vercel Web Analytics: page views, no cookies. */}
        <Analytics />
      </body>
    </html>
  );
}
