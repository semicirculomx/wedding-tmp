import { Metadata } from "next";
import FacebookPixel from "./components/fb-pixel/fb-pixel";
import { GoogleTagManager } from "@next/third-parties/google";
import * as Sentry from "@sentry/nextjs";

import "./base.css";

export function generateMetadata(): Metadata {
  return {
    title: "Eterna Prometida",
    description: "Eterna Prometida",
    other: {
      ...Sentry.getTraceData(),
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon.svg" />
      </head>
      <GoogleTagManager gtmId="GTM-NBXXH3TM" />
      <body style={{ backgroundColor: "#f6f4ed" }}>{children}</body>
      <FacebookPixel />
    </html>
  );
}
