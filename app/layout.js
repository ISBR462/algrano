import "./globals.css";

export const metadata = {
  title: "AlGrano",
  description: "Tu grupo de WhatsApp, solo lo que importa.",
};

export const viewport = { themeColor: "#0f1115", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
