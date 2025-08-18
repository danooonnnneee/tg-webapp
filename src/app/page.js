"use client";
import { useEffect, useState } from "react";
import { Home, BookOpen, User, Star, Phone } from "lucide-react";

const SECTIONS = [
  { name: "Главная", icon: <Home size={20} /> },
  { name: "Курсы", icon: <BookOpen size={20} /> },
  { name: "Профиль", icon: <User size={20} /> },
  { name: "Отзывы", icon: <Star size={20} /> },
  { name: "Контакты", icon: <Phone size={20} /> },
];

export default function Page() {
  const [active, setActive] = useState("Главная");

  useEffect(() => {
    const tg = globalThis.Telegram?.WebApp;
    tg?.ready();
    tg?.expand();
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 flex flex-col">
      {/* Контент страницы */}
      <div className="flex-1 p-4">
        {active === "Главная" && (
          <p>Добро пожаловать в наше мини-приложение! 🚀 Здесь будет презентация и быстрые действия.</p>
        )}
        {active === "Курсы" && (
          <p>Каталог курсов появится здесь. 📚 Фильтры, карточки и оплата добавим позже.</p>
        )}
        {active === "Профиль" && (
          <p>Раздел профиля пользователя: прогресс, покупки, настройки. 👤</p>
        )}
        {active === "Отзывы" && (
          <p>Отзывы студентов и форма отправки. 🗣</p>
        )}
        {active === "Контакты" && (
          <p>Контакты: email, Telegram, время работы. 📞</p>
        )}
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
    </main>
  );
}
