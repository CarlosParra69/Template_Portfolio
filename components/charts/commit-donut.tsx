"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import { GlassPanel } from "@/components/ui/glass-panel";
import { HowItWorks } from "@/components/ui/how-it-works";
import { share } from "@/lib/commits";
import { commitStats, ui } from "@/lib/content";
import { cx } from "@/lib/cx";

const RADIUS = 82;
const LENGTH = 2 * Math.PI * RADIUS;
// Separación de superficie entre los dos arcos.
const GAP = 3;

const authors = [
  { key: "carlos", name: ui.chartCarlos, stroke: "var(--color-red)", dot: "bg-red" },
  { key: "nicolas", name: ui.chartNicolas, stroke: "var(--color-muted)", dot: "bg-muted" },
] as const;

/** Commits por autor: Carlos en el rojo de la marca y Nicolás en gris, con la tabla equivalente. */
export function CommitDonut() {
  const [id, setId] = useState(commitStats[0].id);
  const part = commitStats.find((item) => item.id === id)!;
  const total = part.carlos + part.nicolas;
  const percents = share(part.carlos, part.nicolas);
  const select = (next: typeof id) => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !("startViewTransition" in document)) return setId(next);
    document.startViewTransition(() => flushSync(() => setId(next)));
  };
  let start = 0;
  const rows = authors.map((author, index) => {
    const value = part[author.key];
    const length = total ? (LENGTH * value) / total : 0;
    const row = { ...author, value, percent: percents[index], length, start };
    start += length;
    return row;
  });

  return (
    <GlassPanel as="figure" aria-labelledby="titulo-commits" className="mt-16 p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 id="titulo-commits" className="subtitle">
          {ui.chartTitle}
        </h3>
        <div role="group" aria-label={ui.chartSelectorLabel} className="segmented">
          {commitStats.map((item) => (
            <button key={item.id} type="button" aria-pressed={item.id === id} onClick={() => select(item.id)}>
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid items-center gap-8 md:grid-cols-[auto_1fr] md:gap-14">
        <svg viewBox="0 0 200 200" aria-hidden="true" className="donut">
          {rows.map((row) => (
            <circle
              key={row.key}
              cx="100"
              cy="100"
              r={RADIUS}
              fill="none"
              stroke={row.stroke}
              strokeWidth="20"
              strokeDasharray={`${Math.max(row.length - GAP, 0)} ${LENGTH}`}
              strokeDashoffset={-(row.start + GAP / 2)}
              transform="rotate(-90 100 100)"
            >
              <title>{`${row.name}: ${row.value} ${ui.chartCommits.toLowerCase()} (${row.percent} %)`}</title>
            </circle>
          ))}
          <text x="100" y="104" textAnchor="middle" className="donut-total">
            {total}
          </text>
          <text x="100" y="128" textAnchor="middle" className="donut-caption">
            {ui.chartCommits.toLowerCase()}
          </text>
        </svg>

        <div>
          <ul className="commit-legend space-y-4">
            {rows.map((row) => (
              <li key={row.key} className="flex items-baseline gap-3 border-b border-white/10 pb-3">
                <span aria-hidden="true" className={cx("size-3 shrink-0 self-center rounded-full", row.dot)} />
                <span className="flex-1">{row.name}</span>
                <span className="text-3xl font-semibold">{row.value}</span>
                <span className="w-14 text-right tabular-nums text-muted">{row.percent} %</span>
              </li>
            ))}
          </ul>
          <figcaption className="mt-4 text-sm text-muted">{ui.chartNote}</figcaption>
          <div className="mt-4">
            <HowItWorks id="donut" />
          </div>
        </div>
      </div>

      {/* Una tabla ignora el ancho de sr-only: se oculta su contenedor. */}
      <div className="sr-only">
        <table>
          <caption>{ui.chartTableCaption}</caption>
          <thead>
            <tr>
              <th scope="col">{ui.chartSelectorLabel}</th>
              <th scope="col">{ui.chartAuthor}</th>
              <th scope="col">{ui.chartCommits}</th>
              <th scope="col">{ui.chartShare}</th>
            </tr>
          </thead>
          <tbody>
            {commitStats.flatMap((item) => {
              const shares = share(item.carlos, item.nicolas);
              return authors.map((author, index) => (
                <tr key={`${item.id}-${author.key}`}>
                  <th scope="row">{item.label}</th>
                  <td>{author.name}</td>
                  <td>{item[author.key]}</td>
                  <td>{shares[index]} %</td>
                </tr>
              ));
            })}
          </tbody>
        </table>
      </div>
    </GlassPanel>
  );
}
