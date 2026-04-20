import { useState } from "react";
import { Navbar } from "../Navbar";
import { Footer } from "../Footer";
import { FadeIn } from "../FadeIn";
import { Button } from "../Button";
import { Mail, Phone, Calendar, CheckCircle2 } from "lucide-react";
import { withBase } from "../../lib/paths";

interface ContactPageProps {
  heroHeading?: string;
  heroSubheading?: string;
  email?: string;
  phone?: string;
  address?: string;
  calendlyUrl?: string;
}

export function ContactPage({
  heroHeading = "Get in touch",
  heroSubheading = "We aim to respond within one business day.",
  email = "{{CONTACT_EMAIL}}",
  phone = "+34 604 14 52 42",
  address = "La Marina Urb, San Fulgencio, 03177 Alicante, Spain",
  calendlyUrl = "",
}: ContactPageProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  return (
    <>
      <Navbar />
      <main className="pt-[80px]">
        <div className="flex flex-col bg-cream min-h-screen pb-24">
          <section className="py-20 text-center px-4">
            <FadeIn>
              <h1 className="mb-6">{heroHeading}</h1>
              <p className="text-xl text-text-muted">{heroSubheading}</p>
            </FadeIn>
          </section>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid lg:grid-cols-12 gap-12 items-start">
              <FadeIn className="lg:col-span-4 space-y-6">
                <a href={`mailto:${email}`} className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-border hover:border-teal-mid hover:shadow-md transition-all group">
                  <div className="w-12 h-12 rounded-full bg-teal-pale flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-teal-deep" />
                  </div>
                  <div>
                    <div className="text-sm text-text-muted mb-1">Email us</div>
                    <div className="font-medium text-teal-deep group-hover:underline">{email}</div>
                  </div>
                </a>
                <a href={`tel:${phone?.replace(/\s/g, '')}`} className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-border hover:border-teal-mid hover:shadow-md transition-all group">
                  <div className="w-12 h-12 rounded-full bg-sage-light/30 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-sage" />
                  </div>
                  <div>
                    <div className="text-sm text-text-muted mb-1">Call us</div>
                    <div className="font-medium text-teal-deep group-hover:underline">{phone}</div>
                  </div>
                </a>
                <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-6 bg-teal-deep text-white rounded-2xl hover:opacity-90 hover:shadow-md transition-all">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-teal-light/80 mb-1">Schedule a chat</div>
                    <div className="font-medium underline underline-offset-2">Book a free call</div>
                  </div>
                </a>
                <div className="p-6 bg-ivory rounded-2xl border border-border mt-8">
                  <h4 className="font-medium text-teal-deep mb-2">Location</h4>
                  <p className="text-sm text-text-muted leading-relaxed">
                    Serving La Marina, San Fulgencio, Guardamar & the southern Costa Blanca
                    <br /><br />
                    {address}
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.2} className="lg:col-span-8 bg-white p-8 md:p-12 rounded-[24px] border border-border shadow-sm">
                {submitted ? (
                  <div className="text-center py-12">
                    <CheckCircle2 className="w-16 h-16 text-sage mx-auto mb-6" />
                    <h2 className="text-2xl mb-4">Thank you for getting in touch</h2>
                    <p className="text-text-muted text-lg mb-8">We aim to respond within one business day.</p>
                    <Button href={withBase("/")} variant="ghost">Back to home</Button>
                  </div>
                ) : (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setSubmitting(true);
                    setError("");
                    const form = e.currentTarget;
                    const data = new FormData(form);
                    data.append("access_key", "YOUR_WEB3FORMS_ACCESS_KEY");
                    data.append("subject", `Website enquiry from ${data.get("firstName")} ${data.get("lastName")}`);
                    data.append("from_name", "Website Contact Form");
                    try {
                      const res = await fetch("https://api.web3forms.com/submit", {
                        method: "POST",
                        body: data,
                      });
                      const result = await res.json();
                      if (result.success) {
                        setSubmitted(true);
                      } else {
                        setError("Something went wrong. Please try again or email us directly.");
                      }
                    } catch {
                      setError("Something went wrong. Please try again or email us directly.");
                    } finally {
                      setSubmitting(false);
                    }
                  }}
                  className="space-y-6"
                >
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-text-body mb-2" htmlFor="firstName">First name <span className="text-red-500">*</span></label>
                        <input name="firstName" id="firstName" required className="w-full px-4 py-3 rounded-lg border border-border focus:ring-teal-mid focus:outline-none focus:ring-2 focus:border-transparent transition-all bg-cream/50" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-body mb-2" htmlFor="lastName">Last name <span className="text-red-500">*</span></label>
                        <input name="lastName" id="lastName" required className="w-full px-4 py-3 rounded-lg border border-border focus:ring-teal-mid focus:outline-none focus:ring-2 focus:border-transparent transition-all bg-cream/50" />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-text-body mb-2" htmlFor="email">Email <span className="text-red-500">*</span></label>
                        <input name="email" id="email" type="email" required className="w-full px-4 py-3 rounded-lg border border-border focus:ring-teal-mid focus:outline-none focus:ring-2 focus:border-transparent transition-all bg-cream/50" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-body mb-2" htmlFor="phone">Phone number <span className="text-red-500">*</span></label>
                        <input name="phone" id="phone" type="tel" required className="w-full px-4 py-3 rounded-lg border border-border focus:ring-teal-mid focus:outline-none focus:ring-2 focus:border-transparent transition-all bg-cream/50" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-body mb-2" htmlFor="town">Town / area <span className="text-red-500">*</span></label>
                      <select name="town" id="town" required defaultValue="" className="w-full px-4 py-3 rounded-lg border border-border focus:ring-teal-mid focus:outline-none focus:ring-2 focus:border-transparent transition-all bg-cream/50 appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23017AAA%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22><polyline points=%226 9 12 15 18 9%22/></svg>')] bg-[length:16px_16px] bg-[right_16px_center] bg-no-repeat pr-10">
                        <option value="" disabled>Select your area</option>
                        <option value="La Marina">La Marina</option>
                        <option value="San Fulgencio">San Fulgencio</option>
                        <option value="Guardamar del Segura">Guardamar del Segura</option>
                        <option value="Torrevieja">Torrevieja</option>
                        <option value="Orihuela Costa">Orihuela Costa</option>
                        <option value="Rojales / Ciudad Quesada">Rojales / Ciudad Quesada</option>
                        <option value="Elche / Crevillente">Elche / Crevillente</option>
                        <option value="Other (southern Costa Blanca)">Other (southern Costa Blanca)</option>
                      </select>
                      <p className="text-xs text-text-muted mt-2">Helps us plan the callout route - pick the closest if you're between towns.</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-body mb-2" htmlFor="message">Message <span className="text-red-500">*</span></label>
                      <textarea name="message" id="message" rows={4} required minLength={10} className="w-full px-4 py-3 rounded-lg border border-border focus:ring-teal-mid focus:outline-none focus:ring-2 focus:border-transparent transition-all bg-cream/50 resize-none" placeholder="How can we help?" />
                    </div>

                    <div className="pt-4">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input type="checkbox" name="consent" required className="w-5 h-5 mt-1 text-teal-deep bg-cream border-border focus:ring-teal-mid rounded" />
                        <span className="text-sm text-text-muted leading-relaxed">
                          I consent to my details being stored to respond to this enquiry, in line with the <a href={withBase("/privacy")} target="_blank" className="text-teal-mid underline">Privacy Notice</a>. <span className="text-red-500">*</span>
                        </span>
                      </label>
                    </div>

                    {error && (
                      <div className="p-4 bg-red-50 rounded-xl border border-red-200 text-red-800 text-sm">
                        {error}
                      </div>
                    )}

                    <div className="pt-6">
                      <Button type="submit" className="w-full sm:w-auto px-10" disabled={submitting}>
                        {submitting ? "Sending..." : "Send your message"}
                      </Button>
                    </div>
                  </form>
                )}
              </FadeIn>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
