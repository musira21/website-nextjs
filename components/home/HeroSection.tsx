export default function HeroSection() {
  return (
    <section className="container py-5">
      <div className="row align-items-center gy-4">
        <div className="col-md-4 text-center text-md-start">
          <div
            className="ratio ratio-1x1 rounded-circle bg-body-secondary mx-auto mx-md-0"
            style={{ maxWidth: "12rem" }}
            aria-hidden="true"
          />
        </div>
        <div className="col-md-8">
          <div className="vstack gap-3">
            <h1 className="placeholder-glow">
              <span className="placeholder col-8" />
            </h1>
            <p className="placeholder-glow mb-0">
              <span className="placeholder col-6" />
            </p>
            <p className="placeholder-glow mb-0">
              <span className="placeholder col-10" />
            </p>
            <div className="d-flex flex-wrap gap-2 pt-2">
              <div className="placeholder col-4 rounded-pill" style={{ height: "2.75rem" }} />
              <div className="placeholder col-4 rounded-pill" style={{ height: "2.75rem" }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
