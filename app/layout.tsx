import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const title = "Budget Copain | Sache enfin où part ton argent";
const description =
  "Planifie ton budget par catégorie, suis tes dépenses et ton reste à vivre, épargne à plusieurs. 7 jours d'essai gratuit, sur iPhone et Android.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "budget",
    "finance personnelle",
    "suivi dépenses",
    "gestion dépenses quotidien",
    "catégories de dépenses",
    "app budget iPhone",
    "app budget Android",
    "reste à vivre",
    "épargne partagée",
  ],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "fr_FR",
    url: "https://budgetcopain.com",
    siteName: "Budget Copain",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Budget Copain, ton pote pour gérer ton budget",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
  metadataBase: new URL("https://budgetcopain.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body
        className={`${figtree.variable} ${bricolage.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
