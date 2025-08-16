"use client";
import { themes } from "src/lib/themes";
import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";

export function AppThemeProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      themes={themes.map((theme) => theme.id)}
    >
      {children}
    </ThemeProvider>
  );
}
