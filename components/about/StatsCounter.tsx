"use client";

import { useI18n } from "@/components/providers/LanguageProvider";
import StatCard from "@/components/about/StatCard";

export default function StatsCounter() {
  const { t } = useI18n();

  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-xl-4 g-4">
      {t.about.stats.items.map((item) => (
        <div key={item.id} className="col">
          <StatCard item={item} />
        </div>
      ))}
    </div>
  );
}
