import { expertiseItems } from "@/data/expertise";

const PLACEHOLDER_COUNT = 6;

export default function ExpertiseGrid() {
  const items =
    expertiseItems.length > 0
      ? expertiseItems
      : Array.from({ length: PLACEHOLDER_COUNT }, (_, index) => ({
          id: `placeholder-${index}`,
          title: "",
          subtitle: "",
        }));

  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
      {items.map((item) => (
        <div key={item.id} className="col">
          <div className="card h-100 border-0 bg-body-secondary">
            <div className="card-body">
              {item.title ? (
                <>
                  <h5 className="card-title">{item.title}</h5>
                  <p className="card-text text-body-secondary">{item.subtitle}</p>
                </>
              ) : (
                <div className="placeholder-glow">
                  <span className="placeholder col-5 mb-2 d-block" />
                  <span className="placeholder col-8 d-block" />
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
