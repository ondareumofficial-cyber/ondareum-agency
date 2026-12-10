"use client";

import { useEffect, useId, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { NAV_CTA, NAV_ITEMS, SAMPLE_JUMP_LABEL, SAMPLE_SECTION_ID, SECTION_IDS } from "@/lib/constants";

export function Header() {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header id="top" className="sticky top-0 z-50 border-b border-forest/10 bg-white/90 backdrop-blur-md">
      <div className="h-1 bg-forest" aria-hidden="true" />
      <div className="relative">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="flex items-baseline gap-2 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest">
          <span className="text-sm font-bold tracking-[0.16em] text-forest">
            ONDAREUM
          </span>
          <span className="text-lg font-bold text-ink">온다름</span>
        </a>

        <nav aria-label="주요 메뉴" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-bold text-ink/80 transition-colors hover:text-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >
              {item.label}
            </a>
          ))}
          <a
            href={`#${SAMPLE_SECTION_ID}`}
            className="text-sm font-bold text-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
          >
            {SAMPLE_JUMP_LABEL}
          </a>
          <ButtonLink
            href={`#${SECTION_IDS.inquiry}`}
            className="min-h-10 px-4 py-2 text-sm"
          >
            {NAV_CTA}
          </ButtonLink>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/15 text-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest md:hidden"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {open ? (
        <nav
          id={panelId}
          aria-label="모바일 메뉴"
          className="absolute inset-x-0 top-full border-t border-forest/10 bg-sand shadow-[0_24px_40px_-28px_rgba(6,78,59,0.45)] md:hidden"
        >
          <ul className="mx-auto flex w-full max-w-6xl flex-col px-5 py-3 sm:px-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block rounded-xl px-2 py-3 text-lg font-bold text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                  onClick={close}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <ButtonLink
                href={`#${SAMPLE_SECTION_ID}`}
                variant="secondary"
                className="w-full"
                onClick={close}
              >
                {SAMPLE_JUMP_LABEL}
              </ButtonLink>
            </li>
            <li className="pt-2 pb-3">
              <ButtonLink
                href={`#${SECTION_IDS.inquiry}`}
                className="w-full"
                onClick={close}
              >
                {NAV_CTA}
              </ButtonLink>
            </li>
          </ul>
        </nav>
      ) : null}
      </div>
    </header>
  );
}

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="none">
      <path d="M3 5.5h14M3 10h14M3 14.5h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="none">
      <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
