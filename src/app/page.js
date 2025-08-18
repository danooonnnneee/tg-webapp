// src/app/page.js
"use client";
import { useEffect, useState } from "react";

const SECTIONS = [
  { name: "Главная", icon: "🏠" },
  { name: "Курсы", icon: "📚" },
  { name: "Профиль", icon: "👤" },
  { name: "Отзывы", icon: "⭐" },
  { name: "Контакты", icon: "📞" },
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
      {/* Контент */}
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
      <nav className="grid grid-cols-5 border-t bg-white">
        {SECTIONS.map((sec) => (
          <button
            key={sec.name}
            onClick={() => setActive(sec.name)}
            className={`flex flex-col items-center p-2 text-xs sm:text-sm transition ${
              active === sec.name ? "text-blue-600 font-bold" : "text-gray-400"
            }`}
          >
            <span className="text-lg">{sec.icon}</span>
            <span>{sec.name}</span>
          </button>
        ))}
      </nav>
    </main>
  );
}
