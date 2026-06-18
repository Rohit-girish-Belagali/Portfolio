export type Project = {
  title: string;
  client?: string;
  year: string;
  role: string;
  image?: string;
  tagline?: string;
  desc: string; // may contain <strong> highlights
  bullets?: string[];
  highlight: string;
  stack: string[];
};

/* ---------------------------------------------------------
   EDIT HERE TO ADD / CHANGE PROJECTS
   Drop screenshots into public/assets/ and set `image`.
   Leave `image` empty for a clean gradient panel.
   `desc` accepts <strong>…</strong> to highlight key terms.
   --------------------------------------------------------- */
export const PROJECTS: Project[] = [
  {
    title: "Decentralized Copy Trading Bot",
    client: "Solana & Ethereum",
    year: "2024",
    role: "On-chain / Low-latency",
    image: "/assets/project-trading.svg",
    tagline: "Low-latency copy trading bot for Solana & Ethereum DEXs.",
    desc: "Built an automated copy trading bot with transaction decoding and Uniswap DEX integration. Optimized execution algorithms to <strong>minimize slippage</strong> and built a custom analytics dashboard for portfolio tracking.",
    bullets: [
      "Decoded swap input data in real-time to mirror transactions across Uniswap and Solana DEXs.",
      "Optimized transaction routing and execution paths to execute orders within the same/next block, keeping slippage under 0.5%.",
      "Designed a dashboard for portfolio performance, tracking win-rates, profit/loss metrics, and gas consumption.",
    ],
    highlight: "Minimized slippage via block-level transaction execution",
    stack: ["Solana", "Ethereum", "Web3", "Uniswap", "Solidity", "Low-Latency"],
  },
  {
    title: "E-commerce Flash Sale Automation Bot",
    client: "Independent Project",
    year: "2023",
    role: "Concurrency / Automation",
    image: "/assets/project-ecom.svg",
    tagline: "Multi-threaded flash sale automation system.",
    desc: "Engineered a high-demand automation system for flash-sale retail launches. Features real-time web scraping for price monitoring, live inventory tracking, and concurrent multi-account checkout pipelines.",
    bullets: [
      "Built a multi-threaded request-driven checkout engine capable of simultaneous bypass of cart holds.",
      "Implemented low-overhead web scraping algorithms for microsecond price and stock monitors.",
      "Designed robust anti-bot bypass mechanisms to handle high-demand platforms under load.",
    ],
    highlight: "Simultaneous checkouts across multiple platforms",
    stack: ["Python", "Node.js", "Concurrency", "Web Scraping", "Anti-Bot Bypass"],
  },
  {
    title: "Quantum Machine Learning",
    client: "IJNRD Publication",
    year: "2024",
    role: "Lead Research Author",
    image: "",
    tagline: "Exploring Quantum Machine Learning for enhanced data processing.",
    desc: "Published a peer-reviewed research paper titled <strong>\"Exploring the Potential of Quantum Machine Learning for Enhanced Data Processing\"</strong> (ISSN: 2456-4184). Investigated QML convergence using superposition, qubits, quantum gates, feature maps, and quantum kernels.",
    bullets: [
      "Published peer-reviewed paper in IJNRD demonstrating quantum-inspired algorithms outperforming classical ML on high-dimensional data.",
      "Developed quantum data encoding techniques, quantum feature maps, and quantum kernels; implemented QSVM and QNNs.",
      "Analyzed QML applications across finance, healthcare, and cryptography with exponential speedup over classical methods.",
    ],
    highlight: "Published peer-reviewed paper in IJNRD",
    stack: ["Quantum ML", "Qiskit", "PennyLane", "Python", "QNN", "QSVM"],
  },
  {
    title: "Quantum Kernel Methods",
    client: "Ongoing Research",
    year: "2025",
    role: "Independent Researcher",
    image: "",
    tagline: "Hybrid quantum-classical ML approaches combining quantum kernel methods.",
    desc: "Investigating hybrid quantum-classical ML approaches combining quantum kernel methods with classical preprocessing for pattern recognition. Developed novel algorithms leveraging quantum feature spaces with PCA/t-SNE to optimize computational efficiency.",
    bullets: [
      "Built hybrid architectures integrating quantum circuits with scikit-learn pipelines.",
      "Explored applications in financial time-series prediction and anomaly detection showing 30-40% improvements over classical methods.",
      "Implemented quantum circuits using Qiskit and PennyLane frameworks.",
    ],
    highlight: "Ongoing research manuscript in preparation",
    stack: ["Quantum Kernels", "Qiskit", "PennyLane", "Scikit-Learn", "PCA / t-SNE"],
  },
];
