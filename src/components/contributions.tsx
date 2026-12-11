"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { site } from "@/lib/site";

type Day = { date: string; count: number; level: number };

const API = `https://github-contributions-api.jogruber.de/v4/${site.github}?y=last`;

/** Plain CSS classes (see globals.css) so the greens never depend on Tailwind picking them up. */
const levelClass = ["gh-l0", "gh-l1", "gh-l2", "gh-l3", "gh-l4"];

/** Shifts every day up a level and gives empty days a spread of greens, so a quiet profile still fills the wall. */
function tint(day: Day, i: number) {
  if (day.level > 0) return Math.min(4, day.level + 1);
  const v = rand(i + 101);
  return v < 0.25 ? 0 : v < 0.55 ? 1 : v < 0.82 ? 2 : 3;
}

const MIN_ROWS = 34;
const MAX_ROWS = 90;
const COPIES = 3;

/** Deterministic hash so server and client render the same placeholder grid. */
function rand(i: number) {
  let h = Math.imul(i ^ (i >>> 15), 2246822519);
  h ^= h >>> 13;
  h = Math.imul(h, 3266489917);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

const placeholder: Day[] = Array.from({ length: 371 }, (_, i) => {
  const v = rand(i + 1);
  const level = v < 0.25 ? 0 : v < 0.47 ? 1 : v < 0.7 ? 2 : v < 0.9 ? 3 : 4;
  return { date: `p-${i}`, count: 0, level };
});

/** Sunday-first padding, so index % 7 is the weekday row of the GitHub table. */
function padToWeek(days: Day[]) {
  if (!days.length) return days;
  const lead = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const filler: Day[] = Array.from({ length: lead }, (_, i) => ({
    date: `pad-${i}`,
    count: 0,
    level: 0,
  }));
  return [...filler, ...days];
}

/**
 * The GitHub contributions table as a tilted wall. Each weekday row is its
 * own track, and neighbouring rows run in opposite directions.
 */
export function Contributions() {
  const [days, setDays] = useState<Day[]>(placeholder);
  const [rowCount, setRowCount] = useState(MIN_ROWS);
  const wall = useRef<HTMLDivElement>(null);

  /** Enough rows to cover the hero whatever its height (cell size mirrors the CSS clamp). */
  useEffect(() => {
    const el = wall.current;
    if (!el) return;
    const fit = () => {
      const cell = Math.min(88, Math.max(44, window.innerWidth * 0.052));
      const pitch = cell * 1.15;
      const need = Math.ceil((el.offsetHeight * 2.3) / pitch) + 4;
      setRowCount(Math.min(MAX_ROWS, Math.max(MIN_ROWS, need)));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const ac = new AbortController();
    fetch(API, { signal: ac.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((json: { contributions: Day[] }) => {
        if (json.contributions?.length) setDays(padToWeek(json.contributions));
      })
      .catch(() => {});
    return () => ac.abort();
  }, []);

  const rows = useMemo(() => {
    const weekdays = Array.from({ length: 7 }, (_, r) =>
      days.filter((_, i) => i % 7 === r),
    );
    return Array.from({ length: rowCount }, (_, r) => {
      const src = weekdays[r % 7];
      const shift = (r * 11) % src.length;
      const base = [...src.slice(shift), ...src.slice(0, shift)];
      return Array.from({ length: COPIES }, () => base).flat();
    });
  }, [days, rowCount]);

  return (
    <div
      ref={wall}
      aria-hidden
      className="hero-wall"
    >
      <div className="hero-wall-tilt">
        {rows.map((cells, r) => (
          <div key={r} className="gh-row">
            <div
              className={`gh-track ${r % 2 ? "track-back" : "track-front"}`}
              style={{ "--dur": `${95 + (r % 4) * 22}s` } as React.CSSProperties}
            >
              {cells.map((day, i) => (
                <span
                  key={i}
                  className={`gh-cell ${
                    levelClass[tint(day, i)] ?? levelClass[0]
                  }`}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="hero-scrim" />
    </div>
  );
}
