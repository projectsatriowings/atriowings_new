"use client";

import { useEffect, useState } from "react";
import s from "./ServiceWheel.module.css";

export type WheelItem = { label: string; big: string; small: string };

const defaultItems: WheelItem[] = [
  { label: "Web", big: "99+", small: "Performance" },
  { label: "Marketing", big: "SEO", small: "Digital Marketing" },
  { label: "Design", big: "+85%", small: "Usability" },
  { label: "Video", big: "3x", small: "Engagement" },
];

type Props = {
  items?: WheelItem[];
  activeIndex?: number;
  onChange?: (index: number) => void;
  onSelectActive?: (index: number) => void;
};

export default function ServiceWheel({
  items = defaultItems,
  activeIndex,
  onChange,
  onSelectActive,
}: Props) {
  const n = items.length;
  const [active, setActive] = useState(activeIndex ?? 0);
  const [turn, setTurn] = useState(activeIndex ?? 0);

  useEffect(() => {
    if (
      activeIndex === undefined ||
      activeIndex < 0 ||
      activeIndex >= n ||
      activeIndex === active
    ) {
      return;
    }
    const d = (((activeIndex - active) % n) + n) % n;
    setActive(activeIndex);
    setTurn((prev) => prev + (d === n - 1 ? -1 : d));
  }, [activeIndex, active, n]);

  const go = (k: number) => {
    const d = (((k - active) % n) + n) % n;
    if (!d) {
      onSelectActive?.(k);
      return;
    }
    setActive(k);
    setTurn((prev) => prev + (d === n - 1 ? -1 : d));
    onChange?.(k);
  };

  const cur = items[active] ?? items[0];

  return (
    <div className={s.wheel}>
      <i className={s.dash} />
      <i className={s.glow} />
      <button
        type="button"
        className={s.core}
        aria-live="polite"
        onClick={() => onSelectActive?.(active)}
        aria-label={`Open ${cur.small} service page`}
      >
        <div className={s.big}>{cur.big}</div>
        <div className={s.small}>{cur.small}</div>
      </button>
      {items.map((x, k) => {
        const ang = (k - turn) * (360 / n);
        return (
          <div
            key={x.label}
            className={s.node}
            style={{ transform: `rotate(${ang}deg) translateY(-177%) rotate(${-ang}deg)` }}
          >
            <button
              type="button"
              aria-pressed={k === active}
              data-on={k === active}
              onClick={() => go(k)}
            >
              {x.label}
            </button>
          </div>
        );
      })}
    </div>
  );
}
