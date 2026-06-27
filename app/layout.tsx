import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Какой ты тип найма? — HireFlow",
  description: "Пройди квиз и узнай свой архетип найма: Аналитик, Инноватор, Стратег или Ментор.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
