"use client";
//import hooks
import { useSyncExternalStore } from "react";
//import motion
import { motion } from "motion/react";
//import icons
import { Moon, Sun } from "lucide-react";

const subscribeToTheme = (onStoreChange: () => void) => {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
};

const getThemeSnapshot = () =>
  document.documentElement.classList.contains("dark");

const getServerThemeSnapshot = () => false;

export default function Theme() {
  const dark = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  const toggleTheme = () => {
    const root = document.documentElement;
    if (root.classList.contains("dark")) {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="switch"
      aria-checked={dark}
      aria-label="Toggle Theme"
      className={`relative flex h-10 w-17 shrink-0 cursor-pointer items-center rounded-full border p-1 transition-colors duration-300 ${
        dark
          ? "justify-end border-(--border-color) bg-(--bg-surface)"
          : "justify-start border-(--border-color) bg-(--border-color)/60"
      }`}
    >
      <Sun
        aria-hidden="true"
        className="pointer-events-none absolute left-1.5 size-3.5 text-(--text-secondary)/50"
      />
      <Moon
        aria-hidden="true"
        className="pointer-events-none absolute right-1.5 size-3.5 text-(--text-secondary)/50"
      />

      <Handle dark={dark} />
    </button>
  );
}

const Handle = ({ dark }: { dark: boolean }) => {
  return (
    <motion.div
      layout
      transition={{
        type: "spring",
        visualDuration: 0.25,
        bounce: 0.2,
      }}
      className="relative z-10 flex size-6 items-center justify-center rounded-full bg-(--bg-primary) shadow-sm ring-1 ring-black/5"
    >
      <motion.div
        key={dark ? "moon" : "sun"}
        initial={{ rotate: -45, scale: 0.7, opacity: 0 }}
        animate={{ rotate: 0, scale: 1, opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        {dark ? (
          <Moon className="size-3.5 text-(--accent-primary)" />
        ) : (
          <Sun className="size-3.5 text-amber-500" />
        )}
      </motion.div>
    </motion.div>
  );
};
