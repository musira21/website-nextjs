"use client";

import { statItems, type StatItem } from "@/data/stats";

const PLACEHOLDER_COUNT = 4;

export default function StatsCounter() {
  const items: StatItem[] =
    statItems.length > 0
      ? statItems
      : Array.from({ length: PLACEHOLDER_COUNT }, (_, index) => ({
          id: `placeholder-${index}`,
          label: "",
          value: 0,
        }));

  return (
    <div className="row row-cols-2 row-cols-lg-4 g-4">
      {items.map((item) => (
        <div key={item.id} className="col">
          <div className="card h-100 text-center border-0 bg-body-secondary">
            <div className="card-body">
              {item.label ? (
                <>
                  <div className="display-6 fw-semibold">
                    {item.value}
                    {item.suffix ?? "+"}
                  </div>
                  <p className="card-text text-body-secondary mb-0">
                    {item.label}
                  </p>
                </>
              ) : (
                <div className="placeholder-glow">
                  <span className="placeholder col-6 mx-auto mb-2 d-block" />
                  <span className="placeholder col-8 mx-auto d-block" />
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
