"use client";
import { useTheme } from "next-themes";
import { useRef, useState } from "react";
import { themes, type ThemeOption } from "src/lib/themes";
import { useClickOutside } from "src/hooks/useClickOutside";
import { useMounted } from "src/hooks/useMounted";
import styles from "./ThemeSwitcher.module.scss";

export default function ThemeSwitcher() {
  const { setTheme, resolvedTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mounted = useMounted();
  useClickOutside(wrapperRef, () => setIsOpen(false));

  const currentLabel = themes.find((theme) => theme.id === resolvedTheme)?.label;

  if (!mounted) return null;

  return (
    <div className={styles.customSelectWrapper} ref={wrapperRef}>
      <button
        className={`${styles.selectButton} ${isOpen ? styles.open : ""}`}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {currentLabel}
      </button>

      {isOpen && (
        <ul className={styles.dropdown}>
          {themes.map((theme: ThemeOption) => (
            <li
              key={theme.id}
              className={styles.option}
              onClick={() => {
                setTheme(theme.id);
                setIsOpen(false);
              }}
            >
              {theme.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
