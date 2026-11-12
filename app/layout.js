import "./globals.css";

export const metadata = {
  title: "Em construção | Clone TabNews",
  description:
    "Clone do TabNews em construção para o curso de /ia do Deschamps.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
