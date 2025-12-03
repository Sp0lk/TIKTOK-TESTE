import "./globals.css";

export const metadata = {
  title: "TikTok Dashboard",
  description: "Dashboard unificada"
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body>{children}</body>
    </html>
  );
}
