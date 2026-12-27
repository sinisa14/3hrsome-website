"use client";

import { trackCTAClick } from "@/lib/analytics";

const points = [
  {
    title: "Screened before you meet them",
    body: "Skills test, written English assessment and a video interview with our team.",
  },
  {
    title: "You hire them directly",
    body: "One fee per hire, paid in 3 milestones. No monthly agency markup on the salary.",
  },
  {
    title: "Overlap with your workday",
    body: "Candidates adjust their hours to overlap with your US team.",
  },
];

export default function OffshoreSwitch() {
  return (
    <section id="offshore" className="py-20 px-6 bg-white">
      <div className="max-w-[1100px] mx-auto text-center">
        <h2 className="text-[26px] md:text-[32px] font-extrabold text-brand-black mb-4">
          Tried Offshore Hiring Before?
        </h2>
        <p className="text-lg text-[#444] leading-relaxed max-w-[680px] mx-auto mb-12">
          Some of our clients did too, before they switched to Eastern Europe.
          They pay a little more per person and get a much better fit.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-12">
          {points.map((p) => (
            <div
              key={p.title}
              className="bg-brand-gray rounded-[10px] p-8 border-t-4 border-brand-orange"
            >
              <h3 className="text-xl font-bold text-brand-black mb-3">
                {p.title}
              </h3>
              <p className="text-[15px] text-[#555] leading-relaxed">
                {p.body}
              </p>
            </div>
          ))}
        </div>

        <a
          href="https://tidycal.com/sinisaj/build-your-team-call"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackCTAClick("Compare Your Options", "offshore")}
          className="inline-block bg-brand-orange text-white text-[17px] font-semibold px-9 py-4 rounded-lg hover:bg-brand-orange-hover hover:-translate-y-px transition-all"
        >
          Compare Your Options on a Free Call →
        </a>
      </div>
    </section>
  );
}
