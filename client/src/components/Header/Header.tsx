"use client";

import Link from "next/link";
import styles from "./Header.module.scss";
import ThemeSwitcher from "../ThemeSwitcher/ThemeSwitcher";

export default function Header() {
  return (
    <header className={styles.header}>
      <nav>
        <Link href="/">Главная</Link>
        <Link href="/tests">Тесты</Link>
        <Link href="/about">О проекте</Link>
        <ThemeSwitcher />
      </nav>
    </header>
  );
}
