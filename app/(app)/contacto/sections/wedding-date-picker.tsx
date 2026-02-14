"use client";

import {
  Button,
  Calendar,
  CalendarCell,
  CalendarGrid,
  CalendarGridBody,
  DateInput,
  DatePicker,
  DateSegment,
  Dialog,
  Group,
  Heading,
  Popover,
} from "react-aria-components";
import { getLocalTimeZone, parseDate, today } from "@internationalized/date";
import type { DateValue } from "@internationalized/date";
import { useMemo } from "react";

interface Props {
  name: string;
  value?: string;
  onChange: (value: string) => void;
  onBlur: () => void;
}

function CalendarIcon() {
  return (
    <svg
      aria-hidden
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="3" y="4" width="18" height="17" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function ChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      {direction === "left" ? (
        <path d="M15 6l-6 6 6 6" />
      ) : (
        <path d="M9 6l6 6-6 6" />
      )}
    </svg>
  );
}

export default function WeddingDatePicker({
  name,
  value,
  onChange,
  onBlur,
}: Props) {
  const dateValue = useMemo<DateValue | null>(() => {
    if (!value) {
      return null;
    }

    try {
      return parseDate(value);
    } catch (error) {
      return null;
    }
  }, [value]);

  return (
    <DatePicker
      granularity="day"
      value={dateValue ?? undefined}
      onChange={(date) => onChange(date ? date.toString() : "")}
      onBlur={onBlur}
      name={name}
      className="w-full"
      placeholderValue={today(getLocalTimeZone())}
      aria-label="Seleccionar fecha"
    >
      <Group className="flex h-[41.5px] w-full items-center gap-3 border-b border-primary/10 transition-colors duration-200 focus-within:border-primary/60 hover:border-primary/60">
        <DateInput className="flex grow items-center gap-1 font-body text-body-m text-primary">
          {(segment) => (
            <DateSegment
              segment={segment}
              className="text-inherit rounded px-1 py-0.5 outline-none transition-colors duration-150 focus-visible:bg-primary/10 data-[placeholder]:text-primary/40"
            />
          )}
        </DateInput>
        <Button
          slot="button"
          className="flex h-7 w-7 items-center justify-center rounded-full border border-primary/20 text-primary/60 transition-colors duration-200 hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
        >
          <span className="sr-only">Abrir calendario</span>
          <CalendarIcon />
        </Button>
      </Group>
      <Popover className="mt-2 rounded-2xl border border-primary/10 bg-beige-light p-2 shadow-xl">
        <Dialog className="w-72 space-y-3 p-2">
          <Calendar className="space-y-3">
            <header className="flex items-center justify-between">
              <Button
                slot="previous"
                className="flex h-8 w-8 items-center justify-center rounded-full text-primary/60 transition hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
              >
                <span className="sr-only">Mes anterior</span>
                <ChevronIcon direction="left" />
              </Button>
              <Heading className="font-body text-body-s text-primary" />
              <Button
                slot="next"
                className="flex h-8 w-8 items-center justify-center rounded-full text-primary/60 transition hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
              >
                <span className="sr-only">Mes siguiente</span>
                <ChevronIcon direction="right" />
              </Button>
            </header>
            <CalendarGrid className="space-y-2 text-center">
              <CalendarGridBody className="gap-1">
                {(date) => (
                  <CalendarCell
                    date={date}
                    className="flex h-9 w-9 items-center justify-center rounded-full font-body text-body-xs text-primary/70 transition data-[disabled]:pointer-events-none data-[focused]:bg-primary/10 data-[hovered]:bg-primary/20 data-[selected]:bg-primary data-[selected]:text-base-light data-[disabled]:opacity-30"
                  />
                )}
              </CalendarGridBody>
            </CalendarGrid>
          </Calendar>
        </Dialog>
      </Popover>
    </DatePicker>
  );
}
