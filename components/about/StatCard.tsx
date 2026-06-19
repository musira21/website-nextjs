"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/components/providers/LanguageProvider";
import type { Dictionary } from "@/lib/i18n/types";

type StatItem = Dictionary["about"]["stats"]["items"][number];

type StatCardProps = {
  item: StatItem;
};

function useCountUp(target: number, active: boolean, duration = 1400) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) {
      return;
    }

    let frameId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active, duration, target]);

  return value;
}

export default function StatCard({ item }: StatCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);
  const count = useCountUp(item.value, active);

  useEffect(() => {
    const node = cardRef.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <article ref={cardRef} className={`about-stat-card about-stat-card--${item.id}`}>
      <div className="about-stat-icon" aria-hidden="true">
        <i className={`bi ${item.icon}`} />
      </div>
      <div className="about-stat-value" aria-live="polite">
        {count}
        <span className="about-stat-suffix">{item.suffix ?? "+"}</span>
      </div>
      <h3 className="about-stat-label">{item.label}</h3>
      <p className="about-stat-caption">{item.caption}</p>
    </article>
  );
}
