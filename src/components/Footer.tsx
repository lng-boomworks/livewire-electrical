import { withBase } from "../lib/paths";

export function Footer() {
  return (
    <footer className="bg-black text-white/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8">
          {/* Brand */}
          <div>
            <a href={withBase("/")} className="flex items-center gap-3 mb-6">
              <img
                src={withBase("/images/livewire-logo.jpg")}
                alt="Livewire Electrical"
                className="h-32 w-auto"
              />
            </a>
            <p className="text-[15px] leading-relaxed mb-6 max-w-sm">
              Bilingual electricians serving La Marina, San Fulgencio, Guardamar and the southern Costa Blanca. Fully qualified, fully insured, fully local.
            </p>
            <div className="flex flex-col gap-2 text-[14px]">
              <a href="tel:+34604145242" className="hover:text-white transition-colors">+34 604 14 52 42</a>
              <a href="mailto:{{CONTACT_EMAIL}}" className="hover:text-white transition-colors">{`{{CONTACT_EMAIL}}`}</a>
              <span>La Marina Urb, San Fulgencio, 03177 Alicante, Spain</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-medium mb-6">Navigation</h4>
            <ul className="flex flex-col gap-3 text-[15px]">
              <li><a href={withBase("/services")} className="hover:text-white transition-colors">Services</a></li>
              <li><a href={withBase("/about")} className="hover:text-white transition-colors">About</a></li>
              <li><a href={withBase("/gallery")} className="hover:text-white transition-colors">Gallery</a></li>
              <li><a href={withBase("/blog")} className="hover:text-white transition-colors">Blog</a></li>
              <li><a href={withBase("/faqs")} className="hover:text-white transition-colors">FAQs</a></li>
              <li><a href={withBase("/contact")} className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Legal & Contact */}
          <div>
            <h4 className="text-white font-medium mb-6">Legal & Contact</h4>
            <ul className="flex flex-col gap-3 text-[15px]">
              <li><a href={withBase("/privacy")} className="hover:text-white transition-colors">Privacy Notice</a></li>
              <li><a href={withBase("/contact")} className="hover:text-white transition-colors">Contact Us</a></li>
              <li className="pt-2">
                <a
                  href={withBase("/contact")}
                  className="inline-block px-4 py-2 border border-white/20 rounded hover:bg-white/10 hover:text-white transition-colors text-sm font-medium"
                >
                  Get a free quote
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm">&copy; {new Date().getFullYear()} Livewire Electrical. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-2">
            {["Boletín/CIE certified", "Fully insured", "Bilingual EN/ES", "Free quotes"].map((badge) => (
              <div key={badge} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-white/80">
                {badge}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
