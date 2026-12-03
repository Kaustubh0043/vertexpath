import React, { useEffect, useRef, useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';

interface DateOfBirthPickerProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
}

const formatIsoDate = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const parseIsoDate = (value: string) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const date = new Date(year, month, day);
  if (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day) return null;
  return date;
};

const parseDisplayDate = (value: string) => {
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  const displayMatch = /^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/.exec(value.trim());
  if (isoMatch) return parseIsoDate(value.trim());
  if (!displayMatch) return null;

  const day = Number(displayMatch[1]);
  const month = Number(displayMatch[2]) - 1;
  const year = Number(displayMatch[3]);
  if (year < 1900) return null;

  const date = new Date(year, month, day);
  if (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day) return null;
  return date;
};

const formatDisplayDate = (value: string) => {
  const date = parseIsoDate(value);
  if (!date) return '';
  return `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`;
};

export const DateOfBirthPicker: React.FC<DateOfBirthPickerProps> = ({ id, value, onChange }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const today = new Date();
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const selectedDate = parseIsoDate(value);
  const initialMonth = selectedDate ?? todayStart;
  const [inputValue, setInputValue] = useState(() => formatDisplayDate(value));
  const [inputError, setInputError] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [visibleMonth, setVisibleMonth] = useState(
    () => new Date(initialMonth.getFullYear(), initialMonth.getMonth(), 1)
  );
  const currentMonth = new Date(todayStart.getFullYear(), todayStart.getMonth(), 1);
  const yearOptions = Array.from(
    { length: todayStart.getFullYear() - 1899 },
    (_, index) => todayStart.getFullYear() - index
  );
  const monthOptions = Array.from({ length: 12 }, (_, index) => index);
  const firstDayOffset = (new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1).getDay() + 6) % 7;
  const calendarDays = Array.from({ length: 42 }, (_, index) =>
    new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), index - firstDayOffset + 1)
  );
  const visibleMonthStart = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1);
  const visibleMonthEnd = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 0);
  const minimumDate = new Date(1900, 0, 1);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const changeInput = (nextValue: string) => {
    setInputValue(nextValue);
    if (!nextValue.trim()) {
      setInputError('');
      onChange('');
      return;
    }

    const date = parseDisplayDate(nextValue);
    if (!date || date < minimumDate || date > todayStart) {
      setInputError('');
      onChange('');
      return;
    }

    setInputError('');
    onChange(formatIsoDate(date));
    setVisibleMonth(new Date(date.getFullYear(), date.getMonth(), 1));
  };

  const selectDate = (date: Date) => {
    const isoDate = formatIsoDate(date);
    setInputValue(formatDisplayDate(isoDate));
    setInputError('');
    onChange(isoDate);
    setVisibleMonth(new Date(date.getFullYear(), date.getMonth(), 1));
    setIsOpen(false);
  };

  const moveMonth = (amount: number) => {
    setVisibleMonth((month) => new Date(month.getFullYear(), month.getMonth() + amount, 1));
  };

  return (
    <div ref={wrapperRef} className="relative">
      <div className="relative">
        <input
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="bday"
          required
          maxLength={10}
          placeholder="DD/MM/YYYY"
          value={inputValue}
          aria-invalid={Boolean(inputError)}
          aria-describedby={inputError ? `${id}-error` : undefined}
          onChange={(event) => {
            const nextValue = event.target.value;
            const parsedDate = parseDisplayDate(nextValue);
            event.currentTarget.setCustomValidity(
              nextValue.trim() && (!parsedDate || parsedDate < minimumDate || parsedDate > todayStart)
                ? 'Enter a valid date from 01/01/1900 through today.'
                : ''
            );
            changeInput(nextValue);
          }}
          onBlur={(event) => {
            const parsedDate = parseDisplayDate(inputValue);
            if (inputValue && (!parsedDate || parsedDate < minimumDate || parsedDate > todayStart)) {
              const message = 'Enter a valid date from 01/01/1900 through today.';
              setInputError(message);
              event.currentTarget.setCustomValidity(message);
            } else if (parsedDate) {
              setInputValue(formatDisplayDate(formatIsoDate(parsedDate)));
              event.currentTarget.setCustomValidity('');
            }
          }}
          className="w-full pr-12 text-xs"
        />
        <button
          type="button"
          aria-label={isOpen ? 'Close date of birth calendar' : 'Open date of birth calendar'}
          aria-expanded={isOpen}
          aria-controls={`${id}-calendar`}
          onClick={() => {
            if (!isOpen) {
              const date = parseIsoDate(value) ?? todayStart;
              setVisibleMonth(new Date(date.getFullYear(), date.getMonth(), 1));
            }
            setIsOpen((open) => !open);
          }}
          className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-r-xl text-[var(--text-muted)] transition-colors hover:bg-blue-50 hover:text-[var(--brand-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--brand-primary)]"
        >
          <CalendarDays className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {inputError && (
        <p id={`${id}-error`} className="mt-1 text-xs text-rose-600" role="alert">
          {inputError}
        </p>
      )}

      {isOpen && (
        <div
          id={`${id}-calendar`}
          role="dialog"
          aria-label="Date of birth calendar"
          className="absolute bottom-full left-0 z-50 mb-2 w-full min-w-[300px] max-w-[340px] overflow-hidden rounded-2xl border border-white/80 bg-white/95 p-4 shadow-[0_24px_70px_-20px_rgba(15,23,42,0.32),0_8px_24px_-12px_rgba(37,99,235,0.25)] backdrop-blur-xl"
        >
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <select
                aria-label="Calendar month"
                value={visibleMonth.getMonth()}
                onChange={(event) =>
                  setVisibleMonth(new Date(visibleMonth.getFullYear(), Number(event.target.value), 1))
                }
                className="min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-2 py-2 text-sm font-semibold text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                {monthOptions.map((month) => (
                  <option
                    key={month}
                    value={month}
                    disabled={visibleMonth.getFullYear() === todayStart.getFullYear() && month > todayStart.getMonth()}
                  >
                    {new Date(2000, month, 1).toLocaleString(undefined, { month: 'long' })}
                  </option>
                ))}
              </select>
              <select
                aria-label="Calendar year"
                value={visibleMonth.getFullYear()}
                onChange={(event) =>
                  setVisibleMonth(new Date(Number(event.target.value), visibleMonth.getMonth(), 1))
                }
                className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-2 text-sm font-semibold text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                {yearOptions.map((year) => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                aria-label="Previous month"
                onClick={() => moveMonth(-1)}
                disabled={visibleMonth.getFullYear() === 1900 && visibleMonth.getMonth() === 0}
                className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next month"
                onClick={() => moveMonth(1)}
                disabled={visibleMonthStart >= currentMonth}
                className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center">
            {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((day) => (
              <span key={day} className="py-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                {day}
              </span>
            ))}
            {calendarDays.map((date) => {
              const isSelected = selectedDate?.getTime() === date.getTime();
              const isCurrentMonth = date >= visibleMonthStart && date <= visibleMonthEnd;
              const isToday = date.getTime() === todayStart.getTime();
              const isFuture = date > todayStart;
              const isBeforeMinimum = date < minimumDate;

              return (
                <button
                  key={formatIsoDate(date)}
                  type="button"
                  aria-label={date.toLocaleDateString(undefined, { dateStyle: 'long' })}
                  aria-pressed={isSelected}
                  disabled={isFuture || isBeforeMinimum}
                  onClick={() => selectDate(date)}
                  className={`grid aspect-square place-items-center rounded-lg text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 ${
                    isSelected
                      ? 'bg-blue-600 font-bold text-white shadow-[0_5px_14px_rgba(37,99,235,0.3)]'
                      : isCurrentMonth
                        ? 'text-slate-700 hover:bg-blue-50 hover:text-blue-700'
                        : 'text-slate-300 hover:bg-slate-50'
                  } ${isToday && !isSelected ? 'ring-1 ring-inset ring-blue-300' : ''} ${
                    isFuture || isBeforeMinimum ? 'cursor-not-allowed opacity-35' : ''
                  }`}
                >
                  {date.getDate()}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
            <button
              type="button"
              onClick={() => {
                setInputValue('');
                setInputError('');
                onChange('');
              }}
              className="rounded-lg px-2 py-1.5 text-xs font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => selectDate(todayStart)}
              className="rounded-lg px-2 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-50"
            >
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
