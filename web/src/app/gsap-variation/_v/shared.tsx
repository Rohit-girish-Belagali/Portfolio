// Shared content + helpers for the GSAP hero variations.

export const NAME_FIRST = "Rohit Girish";
export const NAME_LAST = "Belagali";
export const NAME_FULL = "Rohit Girish Belagali";
export const NAME_WORDS = ["Rohit", "Girish", "Belagali"];
export const TAGLINE = ["Software Engineering", "Machine Learning", "Blockchain & Web3"];
export const INTRO =
  "I design performance-driven software architectures, scalable machine learning systems, and decentralized web3 applications that solve complex technical challenges.";

/** Render text as per-character spans (words kept unbreakable) for staggered GSAP work. */
export function Split({
  text,
  charClass = "",
  className = "",
}: {
  text: string;
  charClass?: string;
  className?: string;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((w, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap">
          {w.split("").map((c, ci) => (
            <span key={ci} className={`inline-block ${charClass}`}>
              {c}
            </span>
          ))}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}
