"use client";

import { trackCTAClick } from "@/lib/analytics";

const sectors = [
  { icon: "💻", name: "Software & Tech", desc: "Full-stack, backend, frontend, QA, DevOps, Product" },
  { icon: "📦", name: "Logistics & Operations", desc: "Supply chain, freight, ops management" },
  { icon: "📊", name: "Finance & Accounting", desc: "Controllers, FP&A, bookkeepers, accountants" },
  { icon: "🏗️", name: "Construction & Architecture", desc: "Drafters, estimators, BIM specialists, 3D artists" },
  { icon: "⚡", name: "Renewable Energy", desc: "Solar engineers, energy analysts, sustainability" },
  { icon: "🤖", name: "AI & Machine Learning", desc: "AI engineers, ML engineers, data scientists" },
  { icon: "🔗", name: "Web3 & Blockchain", desc: "Smart contract devs, blockchain engineers" },
  { icon: "🎧", name: "Customer Support", desc: "CS reps, CS leads, QA for support teams" },
];

export default function Roles() {
  return (
    <section id="roles" className="py-20 px-6 bg-brand-gray">
      <div className="max-w-[1100px] mx-auto">
        <h2 className="text-center text-[26px] md:text-[32px] font-extrabold text-brand-black mb-4">
          8 Sectors. One Trusted Partner.
        </h2>
        <p className="text-center text-lg text-[#444] mb-12 leading-relaxed max-w-[600px] mx-auto">
          If the role can be done remotely, we probably hire for it.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 mb-12">
          {sectors.map((s) => (
            <div
              key={s.name}
              className="bg-white rounded-[10px] p-5 text-center shadow-[0_2px_12px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.1)] transition-shadow"
            >
              <div className="text-3xl mb-3">{s.icon}</div>
              <h3 className="text-[15px] font-bold text-brand-black mb-1.5">
                {s.name}
              </h3>
              <p className="text-[13px] text-[#666] leading-snug">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="https://tidycal.com/sinisaj/build-your-team-call"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCTAClick("Book a Free Call — Roles", "roles")}
            className="inline-block bg-brand-orange text-white text-[17px] font-semibold px-9 py-4 rounded-lg hover:bg-brand-orange-hover hover:-translate-y-px transition-all"
          >
            Not Sure If We Hire for Your Role? Book a Free Call →
          </a>
        </div>
      </div>
    </section>
  );
}
