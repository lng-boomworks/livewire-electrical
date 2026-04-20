import { Navbar } from "../Navbar";
import { Footer } from "../Footer";
import { FadeIn } from "../FadeIn";
import { Button } from "../Button";
import { ChevronDown, HelpCircle, MessageCircle } from "lucide-react";
import { withBase } from "../../lib/paths";

type FAQItem = { q: string; a: string };
type FAQCategory = { category: string; items: FAQItem[] };

interface FAQsPageProps {
  heroHeading?: string;
  heroSubheading?: string;
  categories?: FAQCategory[];
}

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function FAQAccordion({ item }: { item: FAQItem }) {
  return (
    <details className="group bg-white rounded-2xl border border-border transition-colors open:border-teal-mid open:shadow-sm">
      <summary className="flex items-start justify-between gap-6 px-6 py-5 cursor-pointer list-none select-none hover:bg-cream/30 rounded-2xl">
        <span className="font-medium text-text-body text-[16px] md:text-[17px] leading-snug">
          {item.q}
        </span>
        <ChevronDown
          className="w-5 h-5 text-teal-deep transition-transform duration-300 group-open:rotate-180 shrink-0 mt-0.5"
          strokeWidth={2}
        />
      </summary>
      <div className="px-6 pb-6 pt-1 text-text-muted leading-relaxed text-[15px]">
        {item.a}
      </div>
    </details>
  );
}

export function FAQsPage({
  heroHeading = "Your questions, answered",
  heroSubheading = "Common questions about our work - certification, pricing, timings and emergencies.",
  categories = [],
}: FAQsPageProps) {
  return (
    <>
      <Navbar />
      <main className="pt-[80px]">
        <div className="flex flex-col bg-white">
          {/* Hero */}
          <section className="bg-cream py-20 md:py-32">
            <div className="max-w-3xl mx-auto px-4 text-center">
              <FadeIn>
                <span className="inline-flex items-center gap-2 text-teal-mid font-medium uppercase tracking-wide text-sm mb-4">
                  <HelpCircle className="w-4 h-4" strokeWidth={2} />
                  FAQs
                </span>
                <h1 className="mb-6">{heroHeading}</h1>
                <p className="text-xl text-text-muted">{heroSubheading}</p>
              </FadeIn>
            </div>
          </section>

          {/* FAQ categories */}
          <section className="py-20 md:py-28">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Jump-to nav */}
              {categories.length > 1 && (
                <FadeIn className="mb-16">
                  <div className="bg-ivory rounded-2xl p-6 md:p-7 border border-border/50">
                    <h2 className="text-sm font-medium uppercase tracking-wide text-teal-mid mb-4">
                      Jump to a section
                    </h2>
                    <ul className="flex flex-wrap gap-2">
                      {categories.map((cat) => (
                        <li key={cat.category}>
                          <a
                            href={`#${slugify(cat.category)}`}
                            className="inline-flex items-center px-4 py-2 rounded-full bg-white border border-border text-[14px] font-medium text-text-body hover:border-teal-mid hover:text-teal-deep transition-colors"
                          >
                            {cat.category}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeIn>
              )}

              <div className="space-y-20">
                {categories.map((cat, catIdx) => (
                  <FadeIn
                    key={cat.category}
                    delay={catIdx * 0.05}
                    id={slugify(cat.category)}
                    className="scroll-mt-32"
                  >
                    <div className="flex items-center gap-3 mb-8">
                      <div className="w-10 h-10 rounded-xl bg-teal-pale flex items-center justify-center shrink-0">
                        <span className="font-serif text-teal-deep text-lg font-medium">
                          {catIdx + 1}
                        </span>
                      </div>
                      <h2 className="text-2xl md:text-[28px] mb-0">{cat.category}</h2>
                    </div>
                    <div className="space-y-3">
                      {cat.items.map((item, i) => (
                        <FAQAccordion key={i} item={item} />
                      ))}
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          </section>

          {/* Still got questions */}
          <section className="bg-ivory py-20">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <FadeIn>
                <div className="bg-white rounded-2xl p-8 md:p-12 border border-border text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-teal-pale mb-6">
                    <MessageCircle className="w-7 h-7 text-teal-deep" strokeWidth={1.5} />
                  </div>
                  <h2 className="text-[28px] md:text-[32px] mb-4">
                    Didn't find your answer?
                  </h2>
                  <p className="text-text-muted text-lg mb-8 max-w-xl mx-auto">
                    Tell us what you're trying to do and we'll come back with a straight answer - in English or Spanish, and with no obligation.
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center gap-3">
                    <Button href={withBase("/contact")}>Get a free quote</Button>
                    <Button variant="ghost" href="tel:+34604145242">
                      Call +34 604 14 52 42
                    </Button>
                  </div>
                </div>
              </FadeIn>
            </div>
          </section>

          {/* Final CTA */}
          <section className="py-24 text-center px-4 bg-teal-deep text-white">
            <FadeIn className="max-w-3xl mx-auto">
              <h2 className="text-white mb-6">Ready to book a visit?</h2>
              <p className="text-white/90 text-lg mb-10">
                Free quote, no obligation, same-day callouts across the southern Costa Blanca.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button variant="white" href={withBase("/contact")}>Get in touch</Button>
                <Button variant="outline-white" href="tel:+34604145242">
                  Call +34 604 14 52 42
                </Button>
              </div>
            </FadeIn>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
