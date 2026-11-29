"use client";

import { useId, useState, useSyncExternalStore } from "react";
import { MAX_FIELD_LENGTH } from "@/lib/constants";
import {
  addMonths,
  formatKoreanDate,
  isRealCalendarDate,
  monthCells,
  todayInSeoul,
} from "@/lib/dates";

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"] as const;

export function DateField({
  id,
  label,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  const today = useSyncExternalStore(subscribeToday, getToday, () => "");
  const [visible, setVisible] = useState<Month | null>(null);
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const active = visible ?? (isRealCalendarDate(today) ? monthOf(today) : null);
  const current = isRealCalendarDate(today) ? monthOf(today) : null;
  const latest = current ? addMonths(current.year, current.monthIndex, 18) : null;
  const cells = active ? monthCells(active.year, active.monthIndex) : [];
  const atCurrentMonth = Boolean(
    active &&
      current &&
      active.year === current.year &&
      active.monthIndex === current.monthIndex,
  );
  const atLatestMonth = Boolean(
    active &&
      latest &&
      active.year === latest.year &&
      active.monthIndex === latest.monthIndex,
  );

  function choose(date: string) {
    onChange(date);
    setOpen(false);
  }

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-bold text-ink">
        {label}
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          name="meetDate"
          type="text"
          inputMode="numeric"
          required
          aria-required="true"
          maxLength={MAX_FIELD_LENGTH}
          autoComplete="off"
          spellCheck={false}
          placeholder="YYYY-MM-DD"
          value={value}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${hintId} ${errorId}` : hintId}
          onChange={(event) => onChange(event.target.value)}
          className={fieldClass(Boolean(error))}
        />
        <button
          type="button"
          className="inline-flex min-h-12 shrink-0 items-center rounded-2xl border border-forest/20 bg-sand px-4 text-sm font-bold text-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => {
            const base = isRealCalendarDate(value) ? value : getToday();
            if (isRealCalendarDate(base)) {
              setVisible(monthOf(base));
            }
            setOpen((currentOpen) => !currentOpen);
          }}
        >
          달력
        </button>
      </div>
      <p id={hintId} className="mt-2 text-sm text-muted">
          {isRealCalendarDate(value)
            ? formatKoreanDate(value)
            : "오늘 이후 날짜를 선택할 수 있습니다."}
      </p>
      {open ? (
        <div
          id={panelId}
          role="dialog"
          aria-label="희망 상담일 달력"
          className="mt-3 rounded-3xl border border-forest/10 bg-sand p-4"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-lg font-bold text-forest disabled:opacity-30"
              aria-label="이전 달"
              disabled={atCurrentMonth}
              onClick={() => setVisible((month) => shiftMonth(month ?? active, -1))}
            >
              ‹
            </button>
            <p className="text-base font-bold text-ink">
              {active ? `${active.year}년 ${active.monthIndex + 1}월` : "달력"}
            </p>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-lg font-bold text-forest disabled:opacity-30"
              aria-label="다음 달"
              disabled={atLatestMonth}
              onClick={() => setVisible((month) => shiftMonth(month ?? active, 1))}
            >
              ›
            </button>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-muted">
            {WEEKDAYS.map((weekday) => (
              <div key={weekday} aria-hidden="true">
                {weekday}
              </div>
            ))}
          </div>
          <div className="mt-1 grid grid-cols-7 gap-1">
            {cells.map((date, index) =>
              date ? (
                <button
                  key={date}
                  type="button"
                  disabled={date < today}
                  aria-pressed={date === value}
                  aria-label={formatKoreanDate(date)}
                  onClick={() => choose(date)}
                  className={dayClass(date === value, date < today, date === today)}
                >
                  {Number(date.slice(-2))}
                </button>
              ) : (
                <span key={`empty-${index}`} />
              ),
            )}
          </div>
        </div>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className="mt-2 text-sm font-bold text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

type Month = { year: number; monthIndex: number };

let cachedToday = "";

function subscribeToday(onStoreChange: () => void) {
  cachedToday = todayInSeoul();
  const kick = window.setTimeout(onStoreChange, 0);
  return () => window.clearTimeout(kick);
}

function getToday() {
  return cachedToday;
}

function monthOf(value: string): Month {
  const [year, month] = value.split("-").map(Number);
  return { year, monthIndex: month - 1 };
}

function shiftMonth(month: Month | null, delta: number): Month | null {
  if (!month) {
    return null;
  }
  return addMonths(month.year, month.monthIndex, delta);
}

function fieldClass(invalid: boolean) {
  return `w-full rounded-2xl border bg-white px-4 py-3 text-base text-ink outline-none transition-colors focus:border-forest ${
    invalid ? "border-danger" : "border-line"
  }`;
}

function dayClass(selected: boolean, past: boolean, today: boolean) {
  if (selected) {
    return "inline-flex h-11 items-center justify-center rounded-2xl bg-forest text-sm font-bold text-white";
  }
  if (past) {
    return "inline-flex h-11 items-center justify-center rounded-2xl text-sm font-bold text-muted/40";
  }
  return `inline-flex h-11 items-center justify-center rounded-2xl text-sm font-bold text-ink hover:bg-white ${
    today ? "ring-1 ring-forest/40" : ""
  }`;
}
