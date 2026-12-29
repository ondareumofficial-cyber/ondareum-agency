"use client";

import { useState } from "react";

/** Digit codes kept in separate chunks so the number is assembled only on click. */
const PHONE_CHUNKS = [
  [48, 49, 48],
  [52, 57, 51, 52],
  [51, 56, 50, 56],
] as const;

function assembleDigits() {
  return PHONE_CHUNKS.map((chunk) => String.fromCharCode(...chunk)).join("");
}

function formatDigits(digits: string) {
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

function shouldRevealForCopy() {
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const hoverPointer = window.matchMedia("(hover: hover)").matches;
  const coarseTouch =
    window.matchMedia("(pointer: coarse)").matches && navigator.maxTouchPoints > 0;
  return finePointer || hoverPointer || !coarseTouch;
}

function openDialer(digits: string) {
  const link = document.createElement("a");
  link.href = `tel:${digits}`;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export function PhoneInquiry() {
  const [revealed, setRevealed] = useState<string | null>(null);

  function handleClick() {
    const digits = assembleDigits();
    openDialer(digits);
    if (shouldRevealForCopy()) {
      setRevealed(formatDigits(digits));
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-sand/40 px-4 py-2 text-sm font-bold text-white transition-colors hover:border-sand hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sand"
      >
        전화 문의
      </button>
      {revealed ? (
        <span className="select-all text-sm font-bold tracking-wide text-white">
          {revealed}
        </span>
      ) : null}
    </div>
  );
}
