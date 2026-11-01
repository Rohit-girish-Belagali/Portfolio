const STATS = [
  { count: 2, suffix: "", label: "Completed engineering internships" },
  { count: 1, suffix: "", label: "Peer-reviewed QML publication" },
  { count: 99, suffix: "%+", label: "Uptime on optimized cloud infra" },
  { count: 2, suffix: "+", label: "Years of research & engineering" },
];

export default function About() {
  return (
    <section id="about" className="relative py-[clamp(5rem,12vh,11rem)] pad-x">
      <div className="reveal-fade mb-[1.2rem] block font-display text-[.8rem] uppercase tracking-[.2em] text-muted">
        <span className="text-accent">01</span> / About
      </div>
      <h2
        className="mb-[clamp(2.2rem,5vh,3.6rem)] max-w-[18ch] font-display text-[clamp(2.2rem,6.5vw,5.5rem)] font-medium leading-[.95] tracking-[-.02em]"
        data-split-lines
      >
        A bit about me
      </h2>

      <div className="grid grid-cols-1 items-start gap-[clamp(2rem,6vw,6rem)] md:grid-cols-[1.1fr_1fr]">
        <div className="reveal-fade space-y-[1.2rem] text-[clamp(1rem,1.5vw,1.15rem)] text-muted [&_strong]:font-semibold [&_strong]:text-text">
          <p>
            I’m a software engineer and researcher drawn to building scalable systems and machine learning models. My work splits between designing hybrid quantum-classical AI architectures and developing robust full-stack applications.
          </p>
          <p>
            I’m a <strong>Founding Engineer</strong> working on AI chatbot safety and government compliance, and previously a <strong>Full Stack Engineering Intern</strong> at Sharp Peak Consulting and a <strong>Software Development Engineering Intern</strong> at Tradyon.ai building monorepo systems and LLM automation.
          </p>
          <p>
            What ties it together is a stubborn curiosity about how complex systems behave under the hood, and the patience to design robust pipelines. I'm looking to collaborate on high-impact engineering challenges in ML, backend, or quantum computing.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10">
          {STATS.map((s) => (
            <div key={s.label} className="reveal-fade border-t border-line pt-4">
              <div
                className="font-display text-[clamp(2.4rem,5vw,3.6rem)] font-medium leading-none tracking-[-.03em] [&_span]:text-accent"
                data-count={s.count}
                data-suffix={s.suffix}
              >
                0
              </div>
              <div className="mt-[.6rem] max-w-[17rem] text-pretty text-[.85rem] text-muted">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
