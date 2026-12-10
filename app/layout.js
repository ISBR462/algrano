import "./globals.css";
import localFont from "next/font/local";

const display = localFont({
  src: [
    { path: "./fonts/playfair-display-latin-800-italic.woff2", weight: "800", style: "italic" },
    { path: "./fonts/playfair-display-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-display",
  display: "swap",
});
const sans = localFont({
  src: [
    { path: "./fonts/ibm-plex-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/ibm-plex-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
});

export const metadata = {
  title: "AlGrano",
  description: "Tu grupo de WhatsApp, solo lo que importa.",
};

export const viewport = { themeColor: "#0c0d0c", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
