
import { useTodoContext } from "../context";

function ThemeToggle() {
  const { themeMode, darkMode, lightMode } = useTodoContext();

  const isDark = themeMode === "dark";

  return (
    <button
      onClick={isDark ? lightMode : darkMode}
      role="switch"
      aria-checked={isDark}
      aria-label="Toggle dark and light theme"
      className={`relative w-16 h-8 rounded-full flex items-center
        transition-all duration-300 shadow-inner
        ${isDark ? "bg-slate-500" : "bg-yellow-400"}`}
    >
      <span className="absolute left-2 text-sm">
        ☀️
      </span>

      <span className="absolute right-2 text-sm">
        🌙
      </span>

      <span
        className={`absolute w-6 h-6 rounded-full bg-white shadow-md
          transition-all duration-300
          ${isDark ? "translate-x-9" : "translate-x-1"}`}
      />
    </button>
  );
}

export default ThemeToggle;
