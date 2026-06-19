type PageSectionProps = {
  title: string;
  children?: React.ReactNode;
};

export default function PageSection({ title, children }: PageSectionProps) {
  return (
    <section className="container py-5">
      <h1 className="display-6 fw-semibold mb-4">{title}</h1>
      {children}
    </section>
  );
}
