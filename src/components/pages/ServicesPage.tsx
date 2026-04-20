import { Navbar } from "../Navbar";
import { Footer } from "../Footer";
import { FadeIn } from "../FadeIn";
import { Button } from "../Button";
import {
  Home,
  Building2,
  Zap,
  Plug,
  CheckCircle2,
  Cable,
  ShieldCheck,
  Lightbulb,
  Waves,
  Store,
  KeyRound,
  Siren,
  Wrench,
  BatteryCharging,
  Gauge,
  Sun,
  FileText,
  Clock,
  Search,
  ZapOff,
  Euro,
  type LucideIcon,
} from "lucide-react";
import { withBase } from "../../lib/paths";

function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <CheckCircle2 className="w-5 h-5 text-sage shrink-0 mt-1" />
      <span className="text-text-body">{children}</span>
    </li>
  );
}

type ServiceBullet = { icon: LucideIcon; text: string };

const services: {
  id: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  bullets: ServiceBullet[];
}[] = [
  {
    id: "domestic",
    icon: Home,
    title: "Domestic electrical",
    desc: "Everything the home needs, from a single socket to a full rewire - with Spanish Boletín / CIE certification where required.",
    bullets: [
      { icon: Cable, text: "Full and partial rewires with certification" },
      { icon: ShieldCheck, text: "Consumer unit upgrades and fault-finding" },
      { icon: Lightbulb, text: "Lighting design, sockets and switches" },
      { icon: Waves, text: "Pool, jacuzzi and garden circuits" },
    ],
  },
  {
    id: "commercial",
    icon: Building2,
    title: "Commercial & villas",
    desc: "Bars, restaurants, shops, offices and rental villas - compliance upgrades, fit-outs and ongoing maintenance.",
    bullets: [
      { icon: Store, text: "Shop, bar and restaurant fit-outs" },
      { icon: KeyRound, text: "Villa-rental compliance upgrades" },
      { icon: Siren, text: "Emergency lighting and safety checks" },
      { icon: Wrench, text: "Maintenance contracts and routine inspections" },
    ],
  },
  {
    id: "ev-solar",
    icon: Zap,
    title: "EV charging & solar-ready",
    desc: "Home EV charger installation and solar-ready upgrades for modern Costa Blanca homes.",
    bullets: [
      { icon: BatteryCharging, text: "Home EV charger installation" },
      { icon: Gauge, text: "Load calculations and consumer unit prep" },
      { icon: Sun, text: "Solar-ready wiring and isolation" },
      { icon: FileText, text: "Advice on tariffs, grants and compliance" },
    ],
  },
  {
    id: "emergency",
    icon: Plug,
    title: "Emergency callouts",
    desc: "Lost power? Tripped breaker? We pick up the phone and turn up the same day across the southern Costa Blanca.",
    bullets: [
      { icon: Clock, text: "Same-day callouts Mon–Sat" },
      { icon: Search, text: "Fault-finding and immediate make-safe" },
      { icon: ZapOff, text: "Tripping and earth leakage diagnostics" },
      { icon: Euro, text: "Transparent hourly rates" },
    ],
  },
];

interface ServicesPageProps {
  heroHeading?: string;
  heroSubheading?: string;
}

export function ServicesPage({
  heroHeading = "What we do",
  heroSubheading = "A range of services tailored to your needs.",
}: ServicesPageProps) {
  return (
    <>
      <Navbar />
      <main className="pt-[80px]">
        <div className="flex flex-col bg-white">
          <section className="bg-cream py-20 md:py-32">
            <div className="max-w-4xl mx-auto px-4 text-center">
              <FadeIn>
                <h1 className="mb-6">{heroHeading}</h1>
                <p className="text-xl text-text-muted">{heroSubheading}</p>
              </FadeIn>
            </div>
          </section>

          <section className="py-20 md:py-32">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
              {services.map((service) => (
                <FadeIn key={service.id} delay={0.1} className="scroll-mt-32" id={service.id}>
                  <div className="flex flex-col md:flex-row gap-8 lg:gap-16">
                    <div className="md:w-1/3 shrink-0">
                      <div className="w-16 h-16 bg-teal-pale rounded-2xl flex items-center justify-center mb-6 border border-teal-light">
                        <service.icon className="w-8 h-8 text-teal-deep" strokeWidth={1.5} />
                      </div>
                      <h2 className="text-3xl mb-4">{service.title}</h2>
                      <p className="text-text-muted text-lg">{service.desc}</p>
                    </div>
                    <div className="md:w-2/3 bg-ivory rounded-2xl p-6 md:p-8 border border-border/50">
                      <ul className="grid sm:grid-cols-2 gap-3">
                        {service.bullets.map((bullet, idx) => {
                          const Icon = bullet.icon;
                          return (
                            <li
                              key={idx}
                              className="flex items-center gap-4 bg-white rounded-xl p-4 border border-border/60 hover:border-teal-mid hover:shadow-sm transition-all group"
                            >
                              <div className="w-11 h-11 rounded-xl bg-teal-pale flex items-center justify-center shrink-0 group-hover:bg-teal-deep transition-colors">
                                <Icon
                                  className="w-5 h-5 text-teal-deep group-hover:text-white transition-colors"
                                  strokeWidth={1.75}
                                />
                              </div>
                              <span className="text-[15px] text-text-body leading-snug">
                                {bullet.text}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </section>

          <section className="py-20 bg-teal-pale">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <FadeIn className="mb-12">
                <h2 className="text-center mb-12">How we work</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-white p-8 rounded-2xl border border-border shadow-sm">
                    <h3 className="text-xl text-teal-deep mb-6 pb-4 border-b border-border">What we always do</h3>
                    <ul className="space-y-4">
                      <CheckItem>Free quotes, no call-out charge for estimates</CheckItem>
                      <CheckItem>Boletín / CIE certification included where required</CheckItem>
                      <CheckItem>Explain the job and the cost in English or Spanish</CheckItem>
                      <CheckItem>Clean up properly and leave the place as we found it</CheckItem>
                    </ul>
                  </div>
                  <div className="bg-white p-8 rounded-2xl border border-border shadow-sm">
                    <h3 className="text-xl text-charcoal mb-6 pb-4 border-b border-border">What we won't do</h3>
                    <ul className="space-y-4 text-text-muted">
                      {["Sell you work you don't actually need", "Cut corners on Spanish regulations", "Leave a job half-finished to chase another", "Disappear after the invoice is paid"].map((item, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="text-red-400 font-bold shrink-0 mt-0.5">&times;</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            </div>
          </section>

          <section className="py-24 text-center px-4 bg-teal-deep text-white">
            <FadeIn className="max-w-3xl mx-auto">
              <h2 className="text-white mb-6">Not sure which service you need?</h2>
              <p className="text-lg text-white/70 mb-10">Get in touch and we'll help you find the right fit.</p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button variant="white" href={withBase("/contact")}>Get in touch</Button>
                <Button variant="outline-white" href="tel:+34604145242">Call +34 604 14 52 42</Button>
              </div>
            </FadeIn>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
