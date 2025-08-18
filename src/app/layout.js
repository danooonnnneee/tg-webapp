"use client";
import { useState } from "react";
import { Home, BookOpen, User, Star, Phone } from "lucide-react";

const SECTIONS = [
  { name: "Главная", icon: <Home size={20} /> },
  { name: "Курсы", icon: <BookOpen size={20} /> },
  { name: "Профиль", icon: <User size={20} /> },
  { name: "Отзывы", icon: <Star size={20} /> },
  { name: "Контакты", icon: <Phone size={20} /> },
];

export default function RootLayout({ children }) {
  const [active, setActive] = useState("Главная");

  return (
    <html lang="ru">
      <body className="bg-gray-100 min-h-screen flex flex-col">
        <div className="flex-1 p-4">
          {active === "Главная" && <p>Добро пожаловать 🚀</p>}
          {active === "Курсы" && <p>Каталог курсов 📚</p>}
          {active === "Профиль" && <p>Ваш профиль 👤</p>}
          {active === "Отзывы" && <p>Отзывы 🗣</p>}
          {active === "Контакты" && <p>Контакты 📞</p>}
        </div>

        {/* Нижнее меню */}
        <nav className="flex justify-around border-t bg-white p-2">
          {SECTIONS.map((sec) => (
            <button
              key={sec.name}
              onClick={() => setActive(sec.name)}
              className={`flex flex-col items-center text-xs transition ${
                active === sec.name ? "text-black font-bold" : "text-gray-400"
              }`}
            >
              {sec.icon}
              <span>{sec.name}</span>
            </button>
          ))}
        </nav>
      </body>
    </html>
  );
}
