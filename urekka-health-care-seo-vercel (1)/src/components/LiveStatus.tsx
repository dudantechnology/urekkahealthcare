import { useEffect, useState } from "react";
import Icon from "./Icon";

const OPEN = 10 * 60; // 10:00
const CLOSE = 14 * 60; // 14:00

function fmtDuration(mins: number) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h <= 0) return `${m} min`;
  if (m === 0) return `${h} hr`;
  return `${h} hr ${m} min`;
}

type Status = { open: boolean; headline: string; detail: string };

function getStatus(now: Date): Status {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const hour = Number(parts.find((part) => part.type === "hour")?.value ?? 0);
  const minute = Number(parts.find((part) => part.type === "minute")?.value ?? 0);
  const mins = hour * 60 + minute;
  const inOpd = mins >= OPEN && mins < CLOSE;

  if (inOpd) {
    return {
      open: true,
      headline: "OPD open now",
      detail: `Closes 2:00 PM · ${CLOSE - mins} min left`,
    };
  }
  if (mins < OPEN) {
    return {
      open: false,
      headline: "OPD closed",
      detail: `Opens today 10:00 AM · in ${fmtDuration(OPEN - mins)}`,
    };
  }
  return {
    open: false,
    headline: "OPD closed",
    detail: `Opens tomorrow 10:00 AM · in ${fmtDuration(1440 - mins + OPEN)}`,
  };
}

type Props = {
  variant?: "strip" | "chip";
  className?: string;
};

/** Shows whether the OPD is open right now in Cuttack (Asia/Kolkata). */
export default function LiveStatus({ variant = "strip", className = "" }: Props) {
  const [status, setStatus] = useState<Status>(() => getStatus(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => setStatus(getStatus(new Date())), 30_000);
    return () => window.clearInterval(id);
  }, []);

  if (variant === "chip") {
    return (
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold ${
          status.open
            ? "border-brand-200 bg-brand-50 text-brand-700"
            : "border-ink-200 bg-white text-ink-500"
        } ${className}`}
      >
        <span className="relative flex h-2 w-2">
          <span
            className={`absolute inline-flex h-full w-full rounded-full ${
              status.open ? "bg-brand-400 animate-pulse-ring" : "bg-ink-300"
            }`}
          />
          <span
            className={`relative inline-flex h-2 w-2 rounded-full ${
              status.open ? "bg-brand-500" : "bg-ink-400"
            }`}
          />
        </span>
        {status.headline}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <span className="relative flex h-2 w-2">
        <span
          className={`absolute inline-flex h-full w-full rounded-full ${
            status.open ? "bg-brand-400 animate-pulse-ring" : "bg-ink-500"
          }`}
        />
        <span
          className={`relative inline-flex h-2 w-2 rounded-full ${
            status.open ? "bg-brand-500" : "bg-ink-400"
          }`}
        />
      </span>
      <span className={status.open ? "font-semibold text-brand-300" : "text-ink-400"}>
        {status.detail}
      </span>
    </span>
  );
}

/** Small inline variant used inside the appointment panel. */
export function LiveStatusInline() {
  const [status, setStatus] = useState<Status>(() => getStatus(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => setStatus(getStatus(new Date())), 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1.5 text-[0.78rem] font-semibold text-brand-700">
      <Icon name="clock" className="h-3.5 w-3.5" />
      {status.headline} · {status.detail}
    </span>
  );
}
