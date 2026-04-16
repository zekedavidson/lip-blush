const BeforeAfterSection = () => {
  const cases = [
    { id: 1, label: "Natural Pink Enhancement" },
    { id: 2, label: "Ombré Lip Color" },
    { id: 3, label: "Full Lip Blush" },
  ];

  return (
    <section className="py-20 bg-background" id="results">
      <div className="container mx-auto px-4">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
          Real Results
        </h2>
        <p className="text-center text-muted-foreground font-sans mb-12 max-w-xl mx-auto">
          See the stunning transformations our clients love
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((c) => (
            <div key={c.id} className="rounded-lg overflow-hidden border border-border">
              <div className="grid grid-cols-2">
                <div className="aspect-square bg-muted flex items-center justify-center">
                  <span className="text-muted-foreground font-sans text-sm">Before</span>
                </div>
                <div className="aspect-square bg-primary/10 flex items-center justify-center">
                  <span className="text-primary font-sans text-sm">After</span>
                </div>
              </div>
              <p className="text-center py-3 font-sans text-sm text-foreground">{c.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterSection;
