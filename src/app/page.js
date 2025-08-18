"use client";
import { useEffect } from "react";

export default function Page() {
  useEffect(() => {
    const tg = globalThis.Telegram?.WebApp;
    tg?.ready();
    tg?.expand();
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 flex flex-col">
      <div className="flex-1 p-4">
        <p>Добро пожаловать в наше мини-приложение! 🚀 Здесь будет презентация и быстрые действия.</p>
      </div>
    </main>
  );
}
