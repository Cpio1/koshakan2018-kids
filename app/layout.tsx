import type { Metadata, Viewport } from "next";
import "@fontsource-variable/nunito";
import "@fontsource/balsamiq-sans/400.css";
import "@fontsource/balsamiq-sans/700.css";
import "@fontsource/pangolin/400.css";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import { kindergarten } from "@/data/kindergarten";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
/** Адрес сайта для абсолютных ссылок Open Graph (задаётся в GitHub Actions или берётся из Vercel) */
const siteOrigin =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "");
const siteUrl = siteOrigin ? `${siteOrigin}${basePath}/` : undefined;

const title = `${kindergarten.name.kz} — Ават ауылы`;
const description =
  "«Қошақан-2018» бөбекжай балабақшасы: 2–5 жастағы балаларға арналған 4 топ, қазақ тілінде тәрбие, 4 мезгіл тамақтану, хореография. Еңбекшіқазақ ауданы, Ават ауылы. Жұмыс уақыты 07:30–18:00.";

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title,
  description,
  applicationName: kindergarten.shortName,
  keywords: ["Қошақан-2018", "балабақша", "бөбекжай", "ясли-сад", "детский сад", "Ават", "Еңбекшіқазақ ауданы"],
  alternates: siteUrl ? { canonical: "./" } : undefined,
  openGraph: {
    type: "website",
    locale: "kk_KZ",
    alternateLocale: ["ru_RU"],
    siteName: kindergarten.name.kz,
    title,
    description,
    ...(siteUrl ? { url: "./", images: [{ url: "og-image.png", width: 1200, height: 630, alt: kindergarten.name.kz }] } : {}),
  },
  twitter: { card: "summary_large_image", title, description },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#83ccf4",
  colorScheme: "only light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="kk" style={{ colorScheme: "light only" }} suppressHydrationWarning>
      <head>
        {/* Класс js включает плавное появление блоков; без JS контент виден сразу */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
