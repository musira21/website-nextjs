import { projectItems } from "@/data/projects";

const PLACEHOLDER_COUNT = 3;

export default function ProjectList() {
  const items =
    projectItems.length > 0
      ? projectItems
      : Array.from({ length: PLACEHOLDER_COUNT }, (_, index) => ({
          id: `placeholder-${index}`,
          title: "",
          role: "",
          summary: "",
          outcome: "",
        }));

  return (
    <div className="row row-cols-1 g-4">
      {items.map((item) => (
        <div key={item.id} className="col">
          <div className="card border-0 bg-body-secondary">
            <div className="card-body">
              {item.title ? (
                <>
                  <h5 className="card-title">{item.title}</h5>
                  <h6 className="card-subtitle mb-2 text-body-secondary">
                    {item.role}
                  </h6>
                  <p className="card-text">{item.summary}</p>
                  <p className="card-text text-body-secondary">{item.outcome}</p>
                </>
              ) : (
                <div className="placeholder-glow">
                  <span className="placeholder col-6 mb-2 d-block" />
                  <span className="placeholder col-4 mb-3 d-block" />
                  <span className="placeholder col-12 mb-2 d-block" />
                  <span className="placeholder col-10 d-block" />
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
