import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DSA Log — Rohit Girish Belagali",
  description: "Daily data structures and algorithms practice log.",
};

export default function DsaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", background: "#070709", color: "#ededf0", cursor: "default" }}>
      {children}
    </div>
  );
}
