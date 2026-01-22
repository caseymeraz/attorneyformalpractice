import Link from "next/link";
import { Scale } from "lucide-react";

const practiceAreas = [
  { title: "Misdiagnosis", href: "/practice-areas/misdiagnosis" },
  { title: "Surgical Errors", href: "/practice-areas/surgical-errors" },
  { title: "Nursing Home Negligence", href: "/practice-areas/nursing-home-negligence" },
  { title: "Birth Injuries", href: "/practice-areas/birth-injuries" },
  { title: "Wrongful Death", href: "/practice-areas/wrongful-death" },
  { title: "Medication Errors", href: "/practice-areas/medication-errors" },
  { title: "Anesthesia Errors", href: "/practice-areas/anesthesia-errors" },
];

const quickLinks = [
  { title: "About Us", href: "/about" },
  { title: "Blog", href: "/blog" },
  { title: "Resources", href: "/resources" },
  { title: "Contact", href: "/contact" },
  { title: "Free Consultation", href: "/free-consultation" },
];

const legalLinks = [
  { title: "Privacy Policy", href: "/privacy-policy" },
  { title: "Terms of Service", href: "/terms-of-service" },
  { title: "Disclaimer", href: "/disclaimer" },
];

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Scale className="h-8 w-8 text-accent" />
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-tight">The Juris Law Firm</span>
                <span className="text-[10px] text-primary-foreground/70 tracking-widest uppercase">Medical Malpractice Attorneys</span>
              </div>
            </Link>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Dedicated to fighting for victims of medical negligence. We hold healthcare providers accountable when their mistakes cause harm.
            </p>
            <div className="mt-6 p-4 bg-accent/20 rounded-lg">
              <p className="text-sm font-semibold text-accent">No Fee Unless We Win</p>
              <p className="text-xs text-primary-foreground/70 mt-1">Free consultations available</p>
            </div>
          </div>

          {/* Practice Areas */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Practice Areas</h3>
            <ul className="space-y-2">
              {practiceAreas.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Get in Touch</h3>
            <p className="text-sm text-primary-foreground/80 mb-4">
              Ready to discuss your case? We offer free, confidential consultations.
            </p>
            <Link
              href="/free-consultation"
              className="inline-block px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-colors"
            >
              Request Free Consultation
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-primary-foreground/60">
              © {new Date().getFullYear()} The Juris Law Firm. All rights reserved. Site by{" "}
              <a href="https://meraz.co" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">Casey Meraz</a>
            </p>
            <div className="flex gap-6">
              {legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs text-primary-foreground/60 hover:text-accent transition-colors"
                >
                  {link.title}
                </Link>
              ))}
            </div>
          </div>
          <p className="text-xs text-primary-foreground/40 mt-4 text-center md:text-left">
            The information on this website is for general information purposes only. Nothing on this site should be taken as legal advice for any individual case or situation. This information is not intended to create, and receipt or viewing does not constitute, an attorney-client relationship.
          </p>
        </div>
      </div>
    </footer>
  );
}
