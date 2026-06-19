export default function ContactInfo() {
  return (
    <div className="vstack gap-4" style={{ maxWidth: "32rem" }}>
      <p className="placeholder-glow mb-0">
        <span className="placeholder col-10" />
      </p>
      <div className="vstack gap-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="border-bottom pb-3">
            <div className="placeholder-glow">
              <span className="placeholder col-3 mb-2 d-block" />
              <span className="placeholder col-7 d-block" />
            </div>
          </div>
        ))}
      </div>
      <div className="placeholder col-4 rounded-pill" style={{ height: "2.75rem" }} />
    </div>
  );
}
