import SectionHead from "./SectionHead";

const JOBS = [
  {
    year: "Aug 2026 to Present",
    role: "Quantum AI Research Intern",
    org: "IIIT Dharwad · Dharwad, India",
    body: "Conducting research on benchmarking QML models for 3D computer vision and geometric learning, designing hybrid quantum-classical AI pipelines, and developing scalable benchmarking frameworks.",
    points: [
      "Benchmarked QML models for 3D computer vision and geometric learning tasks, establishing standardized evaluation metrics.",
      "Designed hybrid quantum-classical AI pipelines by integrating deep learning models with quantum computing frameworks.",
      "Developed scalable benchmarking frameworks comparing accuracy, latency, and memory under simulated quantum environments.",
      "Optimized hybrid model architectures to minimize RAM consumption and embedded system resource utilization.",
    ],
    tags: ["Quantum ML", "Python", "PyTorch", "PennyLane", "Qiskit", "NumPy"],
  },
  {
    year: "Jun 2026 to Aug 2026",
    role: "Full Stack Engineering Intern",
    org: "Sharp Peak Consulting · Hong Kong SAR",
    body: "Owned end-to-end development of the InnoPort Marketplace, deployed serverless cloud infra, integrated payment modules, and optimized performance.",
    points: [
      "Owned the end-to-end development of the InnoPort Marketplace, implementing full-stack features and workflows.",
      "Deployed and maintained cloud infrastructure on DigitalOcean using serverless functions for scalable backend services.",
      "Designed and implemented secure payment integration modules for reception kiosks by integrating Stripe APIs.",
      "Integrated dynamic QR code generation/validation workflows, improving asset tracking and marketplace accessibility.",
    ],
    tags: ["React", "Node.js", "DigitalOcean", "Serverless", "Stripe API", "QR Code"],
  },
  {
    year: "May 2025 to Aug 2025",
    role: "Software Development Engineering Intern",
    org: "Tradyon.ai · Bengaluru, India",
    body: "Developed LLM-powered automation pipelines, built unified monorepo system, and optimized AWS cloud infrastructure with regression alerting.",
    points: [
      "Developed LLM-powered automation pipelines and N8n workflows in Python, reducing manual workload by 40%.",
      "Built unified monorepo system integrating React, Flutter, Node.js, and Python services, reducing duplication by 30%.",
      "Optimized AWS cloud infrastructure with performance monitoring and regression alerting achieving 99.9% uptime.",
      "Launched cloud-native distribution system (Flutter + Firebase + AWS) supporting 10k+ transactions with real-time dashboards.",
    ],
    tags: ["React", "Flutter", "Node.js", "Python", "LLMs", "N8n", "AWS"],
  },
];

export default function Experience() {
  return (
    <section id="work" className="relative py-[clamp(5rem,12vh,11rem)] pad-x">
      <SectionHead index="03" label="Experience" title="Where I've shipped" />

      <div id="timeline" className="relative pl-[clamp(0px,4vw,3rem)]">
        <div className="absolute left-0 top-0 h-full w-px bg-line">
          <i id="timelineProgress" className="absolute left-0 top-0 block h-0 w-full bg-accent" />
        </div>

        {JOBS.map((j) => (
          <article
            key={j.role}
            data-cursor="hover"
            className="grid grid-cols-1 gap-[clamp(1rem,4vw,4rem)] border-t border-line py-[clamp(2rem,5vh,3.5rem)] transition-[padding] duration-500 ease-ease hover:pl-5 md:grid-cols-[230px_1fr]"
          >
            <div>
              <span className="font-display text-[.9rem] tracking-[.03em] text-accent">{j.year}</span>
            </div>
            <div>
              <h3 className="font-display text-[clamp(1.6rem,3.4vw,2.6rem)] font-medium leading-[1.05] tracking-[-.02em]">
                {j.role}
              </h3>
              <div className="my-[.5rem] mb-[1.2rem] font-display text-[.95rem] tracking-[.02em] text-muted">
                {j.org}
              </div>
              <p className="max-w-[60ch] text-[clamp(.95rem,1.4vw,1.08rem)] text-muted">{j.body}</p>
              <ul className="diamond-list mt-[1.2rem] flex max-w-[62ch] flex-col gap-[.6rem]">
                {j.points.map((p) => (
                  <li key={p} className="text-[clamp(.92rem,1.35vw,1.02rem)] text-muted">
                    {p}
                  </li>
                ))}
              </ul>
              <ul className="mt-[1.4rem] flex flex-wrap gap-[.6rem]">
                {j.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-line px-[.8rem] py-[.4rem] text-[.75rem] tracking-[.04em]"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
