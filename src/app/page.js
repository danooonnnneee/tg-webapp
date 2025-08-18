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
    <div className="app-container">
      <main className="content">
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
      </main>

      {/* Нижнее меню */}
      <nav className="bottom-nav">
        {SECTIONS.map((sec) => (
          <button
            key={sec.name}
            onClick={() => setActive(sec.name)}
            className={`nav-btn ${active === sec.name ? "active" : ""}`}
          >
            {sec.icon}
            <span>{sec.name}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
