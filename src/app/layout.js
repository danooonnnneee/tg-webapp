import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "TG WebApp",
  description: "Mini app for Telegram",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex flex-col h-screen">
        {/* Основной контент */}
        <main className="flex-1 p-4">{children}</main>

        {/* Нижняя навигация */}
        <nav className="grid grid-cols-5 bg-gray-100 border-t text-center text-sm">
          <Link href="/" className="p-2 hover:bg-gray-200">🏠 Главная</Link>
          <Link href="/profile" className="p-2 hover:bg-gray-200">👤 Профиль</Link>
          <Link href="/courses" className="p-2 hover:bg-gray-200">📚 Курсы</Link>
          <Link href="/reviews" className="p-2 hover:bg-gray-200">⭐ Отзывы</Link>
          <Link href="/contacts" className="p-2 hover:bg-gray-200">📞 Контакты</Link>
        </nav>
      </body>
    </html>
  );
}
