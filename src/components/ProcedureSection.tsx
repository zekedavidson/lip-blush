const steps = [
  { num: "01", title: "Consultation", desc: "We discuss your desired look, lip shape, and choose the perfect shade together." },
  { num: "02", title: "Color Matching", desc: "Custom pigment blending to complement your skin tone using Korean premium inks." },
  { num: "03", title: "Application", desc: "Gentle, precise needling with numbing for a comfortable 2-hour session." },
  { num: "04", title: "Healing & Reveal", desc: "Color settles in 4–6 weeks revealing your beautiful, natural-looking lip blush." },
];

const ProcedureSection = () => (
  <section className="py-20 bg-background" id="procedure">
    <div className="container mx-auto px-4">
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
        The Procedure
      </h2>
      <p className="text-center text-muted-foreground font-sans mb-12 max-w-xl mx-auto">
        A simple 4-step journey to your dream lips
      </p>

      <div className="max-w-2xl mx-auto space-y-0">
        {steps.map((s, i) => (
          <div key={s.num} className="flex gap-6">
            {/* Timeline */}
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-sans text-sm font-bold shrink-0">
                {s.num}
              </div>
              {i < steps.length - 1 && <div className="w-px flex-1 bg-border my-2" />}
            </div>
            {/* Content */}
            <div className="pb-10">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-1">{s.title}</h3>
              <p className="text-sm text-muted-foreground font-sans leading-relaxed">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProcedureSection;
