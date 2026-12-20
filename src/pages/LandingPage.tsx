import { Link } from "react-router-dom";
import { SectionHeading } from "../components/SectionHeading";
import { CTASection } from "../components/CTASection";
import { FAQAccordion } from "../components/FAQAccordion";
import { siteConfig, teacher } from "../data/siteConfig";
import type { LandingPageData } from "../data/landingPages";

export function LandingPage({ page }: { page: LandingPageData }) {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  return (
    <>
      <section className="bg-graph border-b border-navy-100 py-16 sm:py-20">
        <div className="container-page">
          <p className="font-medium text-gold-700">{page.eyebrow}</p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-semibold text-navy-700 sm:text-5xl">
            {page.heading}
          </h1>
          <p className="mt-4 max-w-xl text-navy-400">{page.intro}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/contact"
              className="inline-block rounded-full bg-navy-700 px-6 py-3 text-center text-[15px] font-medium text-cream hover:bg-navy-600"
            >
              Book a FREE Demo Class
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full border border-navy-700 px-6 py-3 text-center text-[15px] font-medium text-navy-700 hover:bg-navy-50"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading heading={page.coverHeading} supporting={page.coverSupporting} />
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {page.topics.map((topic) => (
              <div key={topic.title} className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
                <h3 className="font-display text-lg font-semibold text-navy-700">{topic.title}</h3>
                <ul className="mt-3 space-y-2">
                  {topic.items.map((item) => (
                    <li key={item} className="flex gap-2 text-[15px] text-navy-600">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading heading={page.workHeading} />
            <ul className="mt-6 space-y-3">
              {page.points.map((point) => (
                <li key={point} className="flex gap-2 text-[15px] text-navy-600">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-600" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-navy-100 bg-white p-8 shadow-soft">
            <p className="font-medium text-gold-700">Your teacher</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-navy-700">{teacher.name}</h3>
            <p className="mt-2 text-[15px] text-navy-400">{teacher.qualification}</p>
            <p className="mt-1 text-[15px] text-navy-400">{teacher.experience}</p>
            <p className="mt-4 text-[15px] text-navy-600">{teacher.specialisation}</p>
            <Link to="/about" className="mt-4 inline-block text-[15px] font-medium text-navy-700 underline">
              More about the teacher
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page max-w-3xl">
          <SectionHeading heading="Frequently Asked Questions" />
          <div className="mt-6">
            <FAQAccordion items={page.faqs} />
          </div>
          <div className="mt-10">
            <p className="font-medium text-navy-700">Related classes</p>
            <ul className="mt-3 space-y-2">
              {page.related.map((r) => (
                <li key={r.to}>
                  <Link to={r.to} className="text-[15px] text-navy-600 underline hover:text-navy-700">
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTASection heading={page.ctaHeading} supporting={page.ctaSupporting} />
    </>
  );
}
