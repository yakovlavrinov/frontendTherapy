"use client";

import Link from "next/link";
import styles from "./HomePageContent.module.scss";

export const HomePageContent = () => {
  return (
    <div className={styles.cta}>
      <h2>Готов начать?</h2>
      <p>Пройди тестирование и проверь, насколько ты готов к реальному собеседованию!</p>
      <Link href="/tests" className={styles.ctaButton}>
        Перейти к тестам
      </Link>
    </div>
  );
};
