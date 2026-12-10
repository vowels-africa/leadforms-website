import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "leadforms — Surveys worth answering.",
  description:
    "Answer five quick questions on topics that matter. Enter a real prize draw themed to the survey. Drawn the last Friday of every month.",
  openGraph: {
    title: "Surveys worth answering. — leadforms",
    description: "Real prizes. Themed to the topic. Drawn monthly.",
  },
  icons: {
    icon: { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-ZA" className={inter.variable} style={{ colorScheme: "light" }} data-scroll-behavior="smooth">
      {process.env.NODE_ENV === "production" && process.env.NEXT_PUBLIC_GTM_ID && (
        <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM_ID} />
      )}
      <body>
        {process.env.NODE_ENV === "production" && process.env.NEXT_PUBLIC_GTM_ID && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${process.env.NEXT_PUBLIC_GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        {children}
      </body>
    </html>
  );
}
