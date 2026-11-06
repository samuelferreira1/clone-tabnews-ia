import "./globals.css";

export const metadata = {
  title: "Minha lista",
  description: "Uma lista com seis nomes especiais.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
