export const themes = [
  { id: "light", label: "☀️ Light" },
  { id: "dim", label: "🌙 Dim" },
  { id: "dark", label: "⚫ Dark" },
  { id: "cyberpunk", label: "🤖 Cyberpunk" },
  { id: "skyrim", label: "⚔️ Skyrim" },
] as const;

export type Theme = (typeof themes)[number]["id"];
export type ThemeOption = (typeof themes)[number];