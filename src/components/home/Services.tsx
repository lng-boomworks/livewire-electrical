import { FadeIn } from "../FadeIn";
import { Zap, Plug, Home, Building2, ArrowRight } from "lucide-react";
import { withBase } from "../../lib/paths";

const services = [
  { icon: Home, title: "Domestic electrical", desc: "Rewires, consumer units, sockets, lighting, pool & garden circuits - all with Boletín/CIE certification.", link: "/services" },
  { icon: Building2, title: "Commercial & villas", desc: "Bars, shops, restaurants and rental villas - from compliance upgrades to full fit-outs.", link: "/services" },
  { icon: Zap, title: "EV charging & solar-ready", desc: "Home EV charger installation and solar-ready upgrades for modern Costa Blanca homes.", featured: true, link: "/services" },
  { icon: Plug, title: "Emergency callouts", desc: "Same-day callouts across La Marina, San Fulgencio and the southern Costa Blanca - we pick up the phone.", link: "/services" },
];

export function Services() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-teal-mid font-medium uppercase tracking-wide text-sm mb-4 block">What we do</span>
          <h2 className="mb-6">Electrical work - done properly, certified correctly</h2>
          <p className="text-lg text-text-muted">
            From a single socket to a full rewire, everything we install is Spanish-compliant, fully insured, and explained in plain English or Spanish.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <a href={withBase(service.link)} className="block h-full group">
                <div className={`h-full p-8 rounded-2xl border transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg ${
                  service.featured
                    ? "bg-teal-deep border-teal-deep text-white shadow-md"
                    : "bg-white border-border hover:border-teal-mid"
                }`}>
                  <service.icon className={`w-8 h-8 mb-6 ${service.featured ? "text-teal-light" : "text-teal-deep"}`} strokeWidth={1.5} />
                  <h3 className={`text-xl mb-3 ${service.featured ? "text-white" : ""}`}>{service.title}</h3>
                  <p className={`mb-6 leading-relaxed ${service.featured ? "text-teal-light" : "text-text-muted"}`}>{service.desc}</p>
                  <span className={`inline-flex items-center text-sm font-medium group-hover:underline underline-offset-4 ${service.featured ? "text-white" : "text-teal-mid"}`}>
                    Learn more <ArrowRight className="w-4 h-4 ml-1" />
                  </span>
                </div>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
