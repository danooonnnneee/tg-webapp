// src/app/page.js (Next.js, App Router)
"use client";
import { useEffect, useState } from "react";

const SECTIONS = ["Главная", "Курсы", "Профиль", "Отзывы", "Контакты"];

export default function Page() {
  const [active, setActive] = useState("Главная");

  useEffect(() => {
    const tg = globalThis.Telegram?.WebApp;
    tg?.ready();
    tg?.expand();
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-2xl font-bold mb-4">Меню</h1>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-6">
        {SECTIONS.map((sec) => (
          <button
            key={sec}
            onClick={() => setActive(sec)}
            className={`rounded-2xl border px-3 py-2 text-sm sm:text-base shadow-sm transition ${
              active === sec ? "bg-black text-white" : "bg-white"
            }`}
          >
            {sec}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow p-4">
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
    </main>
  );
}
