"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Icon } from "./Icon";

type ProductLink = { label: string; href: string };

function NavigationDisclosure({ className, label, children }: { className: string; label: ReactNode; children: ReactNode }) {
  const disclosure = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  useEffect(() => {
    function dismissOutside(event: PointerEvent) {
      const menu = disclosure.current;
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) {
        menu.open = false;
      }
    }
    document.addEventListener("pointerdown", dismissOutside);
    return () => document.removeEventListener("pointerdown", dismissOutside);
  }, []);

  return (
    <details
      className={className}
      ref={disclosure}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          event.currentTarget.open = false;
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.preventDefault();
          event.stopPropagation();
          event.currentTarget.open = false;
          trigger.current?.focus();
        }
      }}
    >
      <summary ref={trigger}>{label}</summary>
      {children}
    </details>
  );
}

export function ProductMenu({ links }: { links: readonly ProductLink[] }) {
  return (
    <NavigationDisclosure className="product-menu" label={<>Products <Icon name="chevron" /></>}>
      <ul className="product-menu-links">
        {links.map(({ label, href }) => (
          <li key={href}><a href={href}>{label}</a></li>
        ))}
      </ul>
    </NavigationDisclosure>
  );
}

export function MobileMenu({ children }: { children: ReactNode }) {
  return (
    <NavigationDisclosure className="mobile-nav" label={<><Icon name="menu" /><Icon name="close" /> Menu</>}>
      <nav aria-label="Mobile navigation">{children}</nav>
    </NavigationDisclosure>
  );
}
