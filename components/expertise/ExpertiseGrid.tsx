"use client";

import { useI18n } from "@/components/providers/LanguageProvider";
import ExpertiseCard from "@/components/expertise/ExpertiseCard";

export default function ExpertiseGrid() {
  const { t } = useI18n();

  return (
    <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">
      {t.expertise.items.map((item) => (
        <div key={item.id} className="col">
          <ExpertiseCard item={item} />
        </div>
      ))}
    </div>
  );
}
