"use client";
//import Link
import Link from "next/link";
//import types
import { Dispatch, SetStateAction } from "react";

type NavigationLinksProps = {
  links: LinksProps[];
  active: string | null;
  setActive: Dispatch<SetStateAction<string | null>>
};

type LinksProps = {
  href: string;
  name: string;
};

export default function NavigationLinks({ links, active, setActive }: NavigationLinksProps) {
  return (
    <nav
      aria-label="Landing page"
      className="hidden items-center gap-1 rounded-full border border-(--border-navbar) bg-(--bg-navbar) p-1 shadow-sm backdrop-blur-xl lg:flex"
    >
      {links.map((link) => {
        const isActive = active === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setActive(link.href)}
            aria-current={isActive ? "page" : undefined}
            className={`rounded-full px-4 xl:px-7 py-2.5 text-sm font-medium transition-colors duration-200 xl:text-[15px] ${
              isActive
                ? "bg-(--accent-primary)/12 text-(--accent-primary) font-semibold ring-1 ring-(--accent-primary)/25"
                : "text-(--text-secondary) hover:bg-(--bg-surface)/60 hover:text-(--text-primary)"
            }`}
          >
            {link.name}
          </Link>
        );
      })}
    </nav>
  );
}