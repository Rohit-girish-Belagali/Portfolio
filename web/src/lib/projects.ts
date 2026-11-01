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
    title: "Learning Capital and the Reverse Information Paradox",
    client: "India Strategy Conference 2026",
    year: "2026",
    role: "Co-Author / Paper Presentation",
    tagline: "A strategic framework for AI-native firms, accepted at ISC 2026, IIM Bangalore.",
    desc: "Co-authored with Nageswara Guptha M: <strong>\"Learning Capital and the Reverse Information Paradox: A Strategic Framework for AI-Native Firms\"</strong>. Accepted for paper presentation at the India Strategy Conference 2026 (IIM Bangalore, 13–15 December 2026) after double-blind review, under Track 3: Technology, Innovation & Digital Transformation.",
    bullets: [
      "Proposal accepted for paper presentation following a double-blind review process (proposal no. 83, PID 1291).",
      "Submitted in Track 3: Technology, Innovation & Digital Transformation.",
      "Conference theme: Ecosystems and Strategy, leveraging entrepreneurship, institutions and technology; hosted at IIM Bangalore, 13–15 December 2026.",
    ],
    highlight: "Accepted for paper presentation at ISC 2026 (IIM Bangalore)",
    stack: ["AI Strategy", "AI-Native Firms", "Learning Capital", "Strategic Framework"],
  },
  {
    title: "Automated Performance Monitoring & Anomaly Detection System",
    client: "Personal Project",
    year: "2025",
    role: "Python / ML / DevOps",
    image: "/assets/project-automated.png",
    tagline: "End-to-end performance monitoring and statistical anomaly detection pipeline.",
    desc: "Architected an end-to-end automated monitoring pipeline in Python that ingests multi-dimensional time-series performance metrics. Implemented a <strong>statistical baseline modeling framework</strong> and anomaly detection algorithms to reduce mean time to detection by 60%.",
    bullets: [
      "Implemented rolling z-score, seasonal decomposition (STL), and exponential smoothing (Holt-Winters) for dynamic baselines.",
      "Developed anomaly detection modules combining Isolation Forest, Local Outlier Factor, and CUSUM (F1-score: 0.91).",
      "Engineered real-time alerting with severity tiers, reducing mean time to detection (MTTD) by 60%.",
    ],
    highlight: "Reduced MTTD by 60% with multi-algorithm statistical baselining",
    stack: ["Python", "scikit-learn", "pandas", "NumPy", "Plotly", "matplotlib", "Time-Series"],
  },
  {
    title: "Decentralized Copy Trading Bot",
    client: "Solana & Ethereum",
    year: "2024",
    role: "On-chain / Low-latency",
    image: "/assets/project-trading.svg",
    tagline: "Low-latency copy trading bot for Solana & Ethereum DEXs.",
    desc: "Built an automated copy trading bot with transaction decoding and Uniswap DEX integration. Optimized execution algorithms to <strong>minimize slippage</strong> and built a custom analytics dashboard for portfolio tracking.",
    bullets: [
      "Decoded raw transaction data using ABI parsing and Solana instruction decoders to reconstruct trade intent in real-time.",
      "Integrated Uniswap V3 DEX smart contract interfaces with optimized slippage controls and dynamic routing logic.",
      "Developed a performance analytics dashboard in React with PostgreSQL tracking P&L, win rate, and latency.",
      "Implemented multi-wallet concurrency with Python asyncio, enabling simultaneous monitoring of 20+ wallets.",
    ],
    highlight: "Minimized slippage via block-level transaction execution",
    stack: ["Python", "Solidity", "Web3.py", "Uniswap SDK", "React", "PostgreSQL", "Solana", "Ethereum"],
  },
  {
    title: "Quantum Machine Learning",
    client: "IJNRD Publication",
    year: "2024",
    role: "Lead Research Author",
    image: "/assets/project-qml.png",
    tagline: "Exploring Quantum Machine Learning for enhanced data processing.",
    desc: "Published a peer-reviewed research paper titled <strong>\"Exploring the Potential of Quantum Machine Learning for Enhanced Data Processing\"</strong> (ISSN: 2456-4184). Investigated QML convergence using superposition, qubits, quantum gates, feature maps, and quantum kernels.",
    bullets: [
      "Published peer-reviewed paper in IJNRD demonstrating quantum-inspired algorithms outperforming classical ML on scientific datasets.",
      "Developed quantum data encoding techniques, quantum feature maps, and quantum kernels; implemented QSVM and QNNs.",
      "Analyzed QML applications across finance, healthcare, and cryptography with exponential speedup over classical methods.",
    ],
    highlight: "Published peer-reviewed paper in IJNRD",
    stack: ["Quantum ML", "Qiskit", "PennyLane", "Python", "QNN", "QSVM"],
  },
  {
    title: "Quantum Kernel Methods",
    client: "Ongoing Research",
    year: "2024–Present",
    role: "Independent Researcher",
    image: "/assets/project-kernel.png",
    tagline: "Hybrid quantum-classical ML approaches combining quantum kernel methods.",
    desc: "Investigating hybrid quantum-classical ML approaches combining quantum kernel methods with classical preprocessing for pattern recognition. Developed novel algorithms leveraging quantum feature spaces with PCA/t-SNE to optimize computational efficiency.",
    bullets: [
      "Designing hybrid quantum-classical ML pipelines combining quantum kernel methods with PCA/t-SNE.",
      "Benchmarking anomaly detection and pattern recognition showing 30-40% improvement on financial datasets.",
      "Implementing quantum circuits using Qiskit and PennyLane integrated with scikit-learn and NumPy/pandas.",
      "Developing reproducible statistical modeling frameworks for automated performance evaluation.",
    ],
    highlight: "Ongoing research manuscript in preparation",
    stack: ["Quantum Kernels", "Qiskit", "PennyLane", "Scikit-Learn", "PCA / t-SNE"],
  },
];
