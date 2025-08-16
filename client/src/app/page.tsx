import { HomePageContent } from "src/components/HomePageContent/HomePageContent";

export default function HomePage() {
  return (
    <section>
      <div>
        <h1>frontendTherapy</h1>
        <p>Помогаем frontend-разработчикам прокачать навыки и подготовиться к собеседованиям</p>
      </div>

      <div>
        <h2>Что внутри?</h2>
        <ul>
          <li>📘 Темы: HTML, CSS, JavaScript, TypeScript, React, Redux, MobX, общие вопросы</li>
          <li>🎯 Режимы: тестирование (готово) • теория, практика, статистика прогресса (в разработке)</li>
          <li>🎨 Поддержка тем: светлая, тёмная, промежуточная (dim), киберпанк и даже Skyrim 😎</li>
        </ul>
      </div>

      <HomePageContent />
    </section>
  );
}
