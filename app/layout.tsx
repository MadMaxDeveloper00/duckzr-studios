import {headers,cookies} from "next/headers";
import {isLocale, detect} from "@/lib/locales";
import {LanguageProvider} from "@/components/layout/StudioNav";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

import { AuthProvider } from "@/contexts/AuthContext";

import RouteTransitionProvider from "@/components/transition/RouteTransitionProvider";

import IntroLoader from "@/components/ui/IntroLoader";

import PresenceProvider from "@/components/providers/PresenceProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Duckzr Studios",
  description: "Interactive game studio experience",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const requestHeaders = await headers();
  const code = requestHeaders.get("x-ds-locale") ?? "";
  const locale = isLocale(code) ? code : detect((await cookies()).get("ds_locale")?.value ?? "",requestHeaders.get("accept-language") ?? "");
  return (
    <html lang={locale} suppressHydrationWarning>

      <body
        className={`
          ${geistSans.variable}
          ${geistMono.variable}
        `}
      >

        <LanguageProvider locale={locale}><AuthProvider>

          <PresenceProvider/>

          <RouteTransitionProvider>

            {children}

            <IntroLoader/>

          </RouteTransitionProvider>

        </AuthProvider></LanguageProvider>

      </body>

    </html>
  );
}


