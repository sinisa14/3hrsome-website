import Image from "next/image";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About 3HRsome | Founder-Led Recruitment for US Companies",
  description:
    "Meet Sinisa Jungic, founder of 3HRsome. 8 years placing Eastern European talent into US startups and small businesses. 700+ placements across software, finance, logistics, and operations.",
  alternates: {
    canonical: "https://3hrsome.com/about",
  },
};

const sectors = [
  "Software & Tech",
  "Logistics & Operations",
  "Finance & Accounting",
  "Construction & Architecture",
  "Renewable Energy",
  "AI & Machine Learning",
  "Web3 & Blockchain",
  "Customer Support",
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="mt-[72px]">
        {/* Hero */}
        <section className="py-20 md:py-[100px] px-6 bg-white">
          <div className="max-w-[900px] mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-brand-black mb-6">
              About 3HRsome
            </h1>
            <p className="text-lg md:text-xl text-[#444] leading-relaxed max-w-[700px] mx-auto">
              We help US and Western European startups and small businesses hire pre-vetted remote
              professionals from Eastern Europe. One focus: getting the right
              person in front of you, fast.
            </p>
          </div>
        </section>

        {/* What We Do */}
        <section className="py-16 px-6 bg-brand-gray">
          <div className="max-w-[900px] mx-auto">
            <h2 className="text-[26px] md:text-[32px] font-extrabold text-brand-black mb-8 text-center">
              What We Do
            </h2>
            <div className="space-y-5 text-[16px] text-[#444] leading-relaxed">
              <p>
                3HRsome is a recruitment agency built for startups and small
                businesses that need good people at a cost that works. We source, screen, and deliver
                pre-vetted remote talent from Eastern and Southeastern Europe.
              </p>
              <p>
                Our candidates are English-proficient, technically assessed, and
                interviewed before they reach your inbox. You get a shortlist
                of 3–5 candidates in 7 business days.
              </p>
              <p>
                Our model is fully success-based. You pay only when you hire. And
                every placement is backed by a 3-month free replacement
                guarantee.
              </p>
            </div>
          </div>
        </section>

        {/* Sectors */}
        <section className="py-16 px-6 bg-white">
          <div className="max-w-[900px] mx-auto">
            <h2 className="text-[26px] md:text-[32px] font-extrabold text-brand-black mb-8 text-center">
              Sectors We Hire For
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {sectors.map((s) => (
                <div
                  key={s}
                  className="bg-brand-gray rounded-[10px] py-5 px-4 text-center text-[15px] font-semibold text-brand-blue"
                >
                  {s}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Founder */}
        <section className="py-16 px-6 bg-brand-gray">
          <div className="max-w-[900px] mx-auto">
            <h2 className="text-[26px] md:text-[32px] font-extrabold text-brand-black mb-10 text-center">
              Meet the Founder
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-10 items-start text-center md:text-left">
              <Image
                src="/images/Sinisa Jungic founder.png"
                alt="Sinisa Jungic — Founder of 3HRsome"
                width={200}
                height={200}
                className="w-[200px] h-[200px] rounded-full border-4 border-brand-blue object-cover object-[center_20%] mx-auto md:mx-0"
              />
              <div>
                <p className="text-[16px] text-[#444] leading-relaxed mb-4">
                  I&apos;m Sinisa Jungic — founder and lead recruiter at
                  3HRsome.
                </p>
                <p className="text-[16px] text-[#444] leading-relaxed mb-4">
                  I&apos;ve spent 8 years placing talent from Eastern Europe
                  into US startups and small businesses. Over 700 placements across software, finance,
                  logistics, and operations. Every search gets my direct
                  attention — no handoffs to junior recruiters.
                </p>
                <p className="text-[16px] text-[#444] leading-relaxed mb-6">
                  I started 3HRsome because I watched founders overpay for slow,
                  impersonal recruitment. There&apos;s a smarter way — and I
                  built it.
                </p>
                <a
                  href="https://www.linkedin.com/in/sinisa-jungic-67303884"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-brand-blue text-white text-[15px] font-semibold py-3 px-6 rounded-lg hover:bg-[#1a1a4a] transition-colors"
                >
                  🔗 Connect on LinkedIn →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-6 bg-brand-blue text-center">
          <div className="max-w-[700px] mx-auto">
            <h2 className="text-[28px] md:text-4xl font-extrabold text-white mb-4">
              Ready to Hire Smarter?
            </h2>
            <p className="text-lg text-white/85 leading-relaxed mb-9">
              Get a shortlist of pre-vetted candidates in 7 days. Pay only when
              you hire.
            </p>
            <a
              href="https://tidycal.com/sinisaj/build-your-team-call"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-brand-orange text-white text-[17px] font-semibold px-9 py-4 rounded-lg hover:bg-brand-orange-hover hover:-translate-y-px transition-all"
            >
              Book a Call with Sinisa →
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
