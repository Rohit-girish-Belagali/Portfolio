import SectionHead from "./SectionHead";

const CAPS = [
  {
    no: "01",
    title: "Software Engineering",
    body: "Building reliable full-stack applications and cross-platform solutions. Shipped web and mobile interfaces using React, Flutter, Node.js, and Python, while establishing unified monorepos and CI/CD pipelines.",
  },
  {
    no: "02",
    title: "Data & ML Engineering",
    body: "Designing robust data pipelines and cloud infrastructure to process massive datasets. Engineering optimized machine learning models for demand forecasting, logistics, and real-time visualization.",
  },
  {
    no: "03",
    title: "Blockchain & Web3",
    body: "Developing decentralized applications and automated trading bots. Integrating Uniswap DEX, decoding blockchain transactions, and deploying smart contracts across Solana and Ethereum networks.",
  },
  {
    no: "04",
    title: "Quantum Computing",
    body: "Investigating the intersection of quantum mechanics and machine learning. Implementing quantum circuits, feature maps, and QSVMs using Qiskit and PennyLane frameworks to benchmark performance gains.",
  },
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="relative py-[clamp(5rem,12vh,11rem)] pad-x">
      <SectionHead index="02" label="What I do" title="Four things I'm good at" />
      <div className="grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-2">
        {CAPS.map((c) => (
          <article
            key={c.no}
            data-cursor="hover"
            className="reveal-fade group relative overflow-hidden bg-bg p-[clamp(1.8rem,4vw,3.2rem)] transition-colors duration-[400ms] ease-ease hover:bg-bg-soft"
          >
            <span className="absolute left-0 top-0 h-[2px] w-0 bg-accent transition-[width] duration-500 ease-ease group-hover:w-full" />
            <span className="font-display text-[.85rem] tracking-[.15em] text-faint">{c.no}</span>
            <h3 className="my-4 font-display text-[clamp(1.4rem,2.6vw,2rem)] font-medium tracking-[-.02em]">
              {c.title}
            </h3>
            <p className="max-w-[46ch] text-[clamp(.95rem,1.4vw,1.08rem)] text-muted">{c.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
