import Link from "next/link";
import { Globe, MessageCircle, Send, Video } from "lucide-react";

const footerLinks = {
  Properties: [
    { label: "Buy in Dubai", href: "/search?category=Buy&city=Dubai" },
    { label: "Rent in Dubai", href: "/search?category=Rent&city=Dubai" },
    { label: "Buy in Abu Dhabi", href: "/search?category=Buy&city=Abu+Dhabi" },
    { label: "Off-Plan Projects", href: "/search?category=Off-Plan" },
    { label: "Luxury Villas", href: "/search?type=Villa" },
    { label: "Penthouses", href: "/search?type=Penthouse" },
  ],
  Communities: [
    { label: "Palm Jumeirah", href: "/search?community=Palm+Jumeirah" },
    { label: "Downtown Dubai", href: "/search?community=Downtown+Dubai" },
    { label: "Dubai Marina", href: "/search?community=Dubai+Marina" },
    { label: "Saadiyat Island", href: "/search?community=Saadiyat+Island" },
    { label: "Al Reem Island", href: "/search?community=Al+Reem+Island" },
    { label: "Yas Island", href: "/search?community=Yas+Island" },
  ],
  Company: [
    { label: "About A W Hunter", href: "/about" },
    { label: "Become an Affiliate", href: "/affiliate" },
    { label: "Owner Portal", href: "/owner" },
    { label: "Market Index", href: "/market-index" },
    { label: "Contact Us", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
  ],
};

const socialLinks = [
  { Icon: Globe, href: "#", label: "Website" },
  { Icon: MessageCircle, href: "#", label: "WhatsApp" },
  { Icon: Send, href: "#", label: "Telegram" },
  { Icon: Video, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-sand">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top section */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-1">
            <div className="mb-6">
              <div className="font-cormorant text-3xl font-light tracking-[0.25em] text-ivory uppercase">
                A W Hunter
              </div>
              <div className="text-[9px] tracking-[0.4em] uppercase font-dm font-medium text-gold mt-0.5">
                Luxury Real Estate
              </div>
            </div>
            <p className="text-sm font-dm text-sand/70 leading-relaxed mb-6 max-w-[280px]">
              The UAE's premier luxury property marketplace, connecting discerning buyers with exceptional homes across Abu Dhabi and Dubai.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-sand/30 flex items-center justify-center hover:border-gold hover:text-gold transition-colors duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-cormorant text-lg font-medium text-ivory tracking-wide mb-5">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm font-dm text-sand/70 hover:text-gold transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-sand/10" />

        {/* Bottom bar */}
        <div className="py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-dm text-sand/50 text-center md:text-left">
            © {new Date().getFullYear()} A W Hunter Real Estate LLC. All rights reserved.
          </p>

          <div className="text-xs font-dm text-sand/40 text-center max-w-xl leading-relaxed">
            <strong className="text-sand/60">RERA Disclaimer:</strong> A W Hunter Real Estate LLC is a licensed real estate brokerage operating under the Real Estate Regulatory Agency (RERA), Dubai Land Department. License No. DED-XXXXX. All property transactions are subject to UAE law and RERA regulations. Property prices and availability are subject to change without notice.
          </div>
        </div>
      </div>
    </footer>
  );
}
