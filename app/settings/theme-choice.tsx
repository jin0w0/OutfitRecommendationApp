"use client";

import { useSyncExternalStore } from "react";
import { THEME_KEY, type Theme } from "../theme";

const CHOICES: [Theme, string][] = [
  ["light", "기본"],
  ["dark", "다크 모드"],
];

// 화면 모드 in 설정: applies at once and is kept in this browser.
export function ThemeChoice() {
  const theme = useSyncExternalStore(subscribe, currentTheme, () => "light" as Theme);

  function choose(next: Theme) {
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Storage blocked (e.g. private mode): applies for this visit only.
    }
  }

  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-medium">화면 모드</h2>
      <div role="radiogroup" aria-label="화면 모드" className="flex gap-2">
        {CHOICES.map(([value, label]) => (
          <label
            key={value}
            className="flex h-10 cursor-pointer items-center rounded-full border border-zinc-300 px-5 text-sm has-checked:border-foreground has-checked:bg-foreground has-checked:text-background dark:border-zinc-600 dark:has-checked:border-foreground"
          >
            <input
              type="radio"
              name="theme"
              value={value}
              checked={theme === value}
              onChange={() => choose(value)}
              className="sr-only"
            />
            {label}
          </label>
        ))}
      </div>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">이 기기의 브라우저에 저장돼요.</p>
    </section>
  );
}

function currentTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

// Re-reads when <html>'s data-theme changes (here, or in another tab's
// choice arriving through the storage event).
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const onStorage = (event: StorageEvent) => {
    if (event.key !== THEME_KEY) return;
    document.documentElement.setAttribute("data-theme", event.newValue === "dark" ? "dark" : "light");
  };
  window.addEventListener("storage", onStorage);
  return () => {
    observer.disconnect();
    window.removeEventListener("storage", onStorage);
  };
}
