import Link from "next/link"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center overflow-hidden shadow-sm p-1">
                <img
                  src="/apple-icon.png"
                  alt="Landscaping Sharks Logo"
                  width={40}
                  height={40}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg leading-tight">Landscaping Sharks</h3>
              </div>
            </div>
            <p className="text-sm text-white/80 italic mb-4">Quality and care — everywhere.</p>
            <p className="text-sm text-white/70">
              Transforming outdoor spaces across Denver, CO with professional landscaping services.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {["Home", "Services", "Our Work", "About Us", "Contact"].map((link) => (
                <Link
                  key={link}
                  href={`/${link.toLowerCase().replace(" ", "-").replace("home", "")}`}
                  className="text-sm text-white/70 hover:text-secondary transition-colors"
                >
                  {link}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Services</h4>
            <div className="flex flex-col gap-2 text-sm text-white/70">
              <p>Lawn Care & Maintenance</p>
              <p>Turf Installation</p>
              <p>Irrigation Systems</p>
              <p>Tree Trimming</p>
              <p>Landscaping Design</p>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Contact</h4>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href="tel:7202988860"
                className="flex items-center gap-2 text-white/70 hover:text-secondary transition-colors"
              >
                <Phone size={16} />
                (720) 298-8860
              </a>
              <a
                href="mailto:info@sharkscapes.com"
                className="flex items-center gap-2 text-white/70 hover:text-secondary transition-colors"
              >
                <Mail size={16} />
                info@sharkscapes.com
              </a>
              <div className="flex items-start gap-2 text-white/70">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span>Denver, CO</span>
              </div>
              <div className="flex items-start gap-2 text-white/70">
                <Clock size={16} className="mt-0.5 flex-shrink-0" />
                <div>
                  <p>Mon-Sat: 8:00 AM – 6:00 PM</p>
                  <p>Sun: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm text-white/60">
          <p>&copy; {new Date().getFullYear()} Landscaping Sharks LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
