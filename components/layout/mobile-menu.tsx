"use client";

import { Menu } from "lucide-react";

const MENU_ID = "menu-movil";

export function MobileMenu({ items, label }: { items: { href: string; label: string }[]; label: string }) {
  return (
    <>
      <button type="button" popoverTarget={MENU_ID} aria-label={label} className="icon-btn lg:hidden">
        <Menu aria-hidden="true" className="size-5" />
      </button>
      <nav id={MENU_ID} popover="auto" aria-label={label} className="glass glass-strong menu-popover">
        <ul className="flex flex-col">
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="block rounded-xl px-4 py-3 hover:bg-paper/10"
                onClick={() => document.getElementById(MENU_ID)?.hidePopover()}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
