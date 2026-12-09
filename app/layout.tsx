import type { Metadata } from "next";
import LegacyScripts from "@/components/LegacyScripts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Apunt - Bages, Berguedà i Solsonès",
    template: "%s",
  },
  description:
    "Mitjà de comunicació d'actualitat, investigació, debat i anàlisi de les comarques del Bages, Berguedà i Solsonès. ",
  keywords: ["apunt", "bages", "berguedà", "solsonès", "notícies", "notícia", "actualitat", "comunicació"],
  icons: {
    icon: "/templates/yoo_nite/favicon.ico",
    apple: "/templates/yoo_nite/apple_touch_icon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ca-es"
      dir="ltr"
      data-config='{"twitter":1,"plusone":0,"facebook":1,"style":"salmon"}'
      suppressHydrationWarning
    >
      <head>
        <link rel="stylesheet" href="/templates/yoo_nite/styles/salmon/css/bootstrap.css" />
        <link rel="stylesheet" href="/templates/yoo_nite/styles/salmon/css/theme.css" />
        <link rel="stylesheet" href="/templates/yoo_nite/css/custom.css" />
      </head>
      <body className="tm-isblog tm-navbar-animated" suppressHydrationWarning>
        {children}
        <LegacyScripts />
      </body>
    </html>
  );
}
