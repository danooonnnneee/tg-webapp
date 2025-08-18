// src/app/page.js (Next.js, App Router)
"use client";
import { useEffect, useState } from "react";

const SECTIONS = [
  { key: "Главная", icon: "🏠" },
  { key: "Курсы", icon: "📚" },
  { key: "Профиль", icon: "👤" },
  { key: "Отзывы", icon: "⭐" },
  { key: "Контакты", icon: "📞" },
];

export default function Page() {
  const [active, setActive] = useState("Главная");

  useEffect(() => {
    const tg = globalThis.Telegram?.WebApp;
    tg?.ready();
    tg?.expand();
  }, []);

  return (
    <main className="flex flex-col min-h-screen bg-gray-100">
      {/* Контент */}
      <div className="flex-1 p-4">
        {active === "Главная" && (
          <p className="bg-white rounded-2xl shadow p-4">
            Добро пожаловать в наше мини-приложение! 🚀 Здесь будет презентация и быстрые действия.
          </p>
        )}
        {active === "Курсы" && (
          <p className="bg-white rounded-2xl shadow p-4">
            Каталог курсов появится здесь. 📚 Фильтры, карточки и оплата добавим позже.
          </p>
        )}
        {active === "Профиль" && (
          <p className="bg-white rounded-2xl shadow p-4">
            Раздел профиля пользователя: прогресс, покупки, настройки. 👤
          </p>
        )}
        {active === "Отзывы" && (
          <p className="bg-white rounded-2xl shadow p-4">
            Отзывы студентов и форма отправки. 🗣
          </p>
        )}
        {active === "Контакты" && (
          <p className="bg-white rounded-2xl shadow p-4">
            Контакты: email, Telegram, время работы. 📞
          </p>
        )}
      </div>

      {/* Нижнее меню */}
      <nav className="grid grid-cols-5 border-t bg-white">
        {SECTIONS.map((sec) => (
          <button
            key={sec.key}
            onClick={() => setActive(sec.key)}
            className={`flex flex-col items-center py-2 text-sm transition ${
              active === sec.key ? "text-black font-bold" : "text-gray-500"
            }`}
          >
            <span className="text-lg">{sec.icon}</span>
            {sec.key}
          </button>
        ))}
      </nav>
    </main>
  );
}
