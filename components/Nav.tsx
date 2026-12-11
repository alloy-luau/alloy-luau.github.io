"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import BrandMark from "@/components/BrandMark";

type NavKey = "home" | "docs" | "play" | "rfcs";

const LINKS: { href: string; label: string; key: NavKey }[] = [
  { href: "/docs/", label: "Docs", key: "docs" },
  { href: "/play/", label: "Playground", key: "play" },
  { href: "/rfcs/", label: "RFCs", key: "rfcs" },
];

/** The page the URL names. `/rfcs/<slug>/` is still the RFCs link. */
function keyFor(pathname: string): NavKey {
  if (pathname.startsWith("/docs")) return "docs";
  if (pathname.startsWith("/play")) return "play";
  if (pathname.startsWith("/rfcs")) return "rfcs";

  return "home";
}

const ICON_LINK =
  "inline-flex h-8 w-8 items-center justify-center rounded-md text-ink-2 no-underline transition-colors hover:text-ink";

/** The top bar: the mark and the name, three pages, and two links out.
 *  The current page comes from the URL, because the root layout renders
 *  the bar once for every route. Under the `sm` breakpoint the page
 *  links move into a panel that the menu button opens. */
export default function Nav() {
  const pathname = usePathname();
  const current = keyFor(pathname);
  const [open, setOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  // The menu closes when the route changes under it.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Focus moves into the open menu and back to the button when it
  // closes. Escape, or a press outside, closes it.
  useEffect(() => {
    if (!open) {
      if (wasOpen.current) buttonRef.current?.focus();

      wasOpen.current = false;

      return;
    }

    wasOpen.current = true;
    menuRef.current?.querySelector("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    const onDown = (e: PointerEvent) => {
      const target = e.target as Node;

      if (menuRef.current?.contains(target) || buttonRef.current?.contains(target)) return;

      setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-ground/80 backdrop-blur">
      {/* The docs and the playground are wider than the other pages, and
          the bar keeps to the width of the page under it. */}
      <div
        className={`mx-auto flex h-14 items-center gap-6 px-5 ${
          current === "docs" || current === "play" ? "max-w-[1400px]" : "max-w-6xl"
        }`}
      >
        <Link href="/" className="flex shrink-0 items-center gap-2 rounded-md text-white no-underline">
          <BrandMark size={24} />
          <span className="text-[17px] font-bold tracking-tight">Alloy</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-5 text-[14px] sm:flex">
          {LINKS.map((l) => (
            <Link
              key={l.key}
              href={l.href}
              aria-current={current === l.key ? "page" : undefined}
              className={`rounded-md no-underline transition-colors hover:text-ink ${
                current === l.key ? "font-medium text-ink" : "text-ink-2"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <a href="https://discord.gg/3QWn9ZTcxC" className={ICON_LINK} title="Alloy on Discord">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
            </svg>
            <span className="sr-only">Alloy on Discord</span>
          </a>
          <a href="https://github.com/alloy-luau" className={ICON_LINK} title="Alloy on GitHub">
            <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
            <span className="sr-only">Alloy on GitHub</span>
          </a>
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            className={`${ICON_LINK} sm:hidden`}
            aria-label={open ? "Close the menu" : "Open the menu"}
            aria-expanded={open}
            aria-controls="nav-menu"
          >
            <svg
              viewBox="0 0 20 20"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d={open ? "M5 5l10 10M15 5L5 15" : "M3.5 6h13M3.5 10h13M3.5 14h13"} />
            </svg>
          </button>
        </div>
      </div>
      {open ? (
        <div ref={menuRef} id="nav-menu" className="nav-menu sm:hidden">
          {LINKS.map((l) => (
            <Link
              key={l.key}
              href={l.href}
              onClick={() => setOpen(false)}
              aria-current={current === l.key ? "page" : undefined}
              className={current === l.key ? "on" : ""}
            >
              {l.label}
            </Link>
          ))}
        </div>
      ) : null}
    </header>
  );
}
