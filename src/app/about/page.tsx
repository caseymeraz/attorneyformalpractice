import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CTABanner } from "@/components/sections/CTABanner";
import {
  Scale,
  Heart,
  Users,
  Target,
  Award,
  BookOpen,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Medical Malpractice Attorneys",
  description:
    "Learn about The Juris Law Firm and our commitment to fighting for victims of medical malpractice. Experienced attorneys, proven results.",
  openGraph: {
    title: "About Us | The Juris Law Firm",
    description:
      "Dedicated medical malpractice attorneys fighting for justice and fair compensation for victims of medical negligence.",
  },
};

const values = [
  {
    icon: Heart,
    title: "Client-Centered Approach",
    description:
      "We put our clients first in everything we do. Your needs, concerns, and goals drive our strategy and actions throughout your case.",
  },
  {
    icon: Scale,
    title: "Pursuit of Justice",
    description:
      "We are passionate advocates for victims of medical negligence. We believe in holding healthcare providers accountable for their actions.",
  },
  {
    icon: BookOpen,
    title: "Medical Expertise",
    description:
      "We have deep knowledge of medical procedures and standards of care, allowing us to build compelling cases with the help of medical experts.",
  },
  {
    icon: Target,
    title: "Results-Focused",
    description:
      "We are committed to achieving the best possible outcomes for our clients, whether through negotiation or litigation.",
  },
  {
    icon: Users,
    title: "Compassionate Support",
    description:
      "We understand the emotional toll of medical malpractice. Our team provides compassionate support throughout the legal process.",
  },
  {
    icon: Award,
    title: "Professional Excellence",
    description:
      "We maintain the highest standards of legal professionalism and ethics in everything we do.",
  },
];

const milestones = [
  {
    stat: "Decades",
    label: "Of Legal Experience",
    description: "Our attorneys bring extensive experience in medical malpractice law.",
  },
  {
    stat: "100%",
    label: "Contingency Fee",
    description: "You never pay unless we win. We invest in your case.",
  },
  {
    stat: "National",
    label: "Representation",
    description: "We help families across the country get justice.",
  },
];

export default function AboutPage() {
  // Schema markup
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: "The Juris Law Firm",
    url: "https://attorneyformalpractice.com",
    description:
      "The Juris Law Firm is a dedicated medical malpractice law firm fighting for victims of medical negligence across the United States.",
    areaServed: "United States",
    serviceType: "Medical Malpractice Law",
    knowsAbout: [
      "Medical Malpractice",
      "Surgical Errors",
      "Misdiagnosis",
      "Birth Injuries",
      "Nursing Home Negligence",
      "Wrongful Death",
    ],
  };

  return (
    <>
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About The Juris Law Firm
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              We are a dedicated team of medical malpractice attorneys committed to
              fighting for victims of medical negligence. Our mission is simple: to help
              injured patients and their families get the justice and compensation they
              deserve.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Our Mission
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Medical malpractice causes devastating harm to hundreds of thousands of
                  Americans each year. Many of these injuries are preventable—the result of
                  negligence, carelessness, or systemic failures in healthcare delivery.
                </p>
                <p>
                  At The Juris Law Firm, we believe that when healthcare providers fail to
                  meet their duty of care, they must be held accountable. Our mission is to
                  be a voice for those who have been harmed, to fight for fair compensation,
                  and to work toward a healthcare system that prioritizes patient safety.
                </p>
                <p>
                  We understand that pursuing a medical malpractice claim can feel
                  overwhelming, especially when you're dealing with the physical and
                  emotional aftermath of medical negligence. That's why we handle every
                  aspect of your case, allowing you to focus on your recovery while we focus
                  on securing the compensation you need for your future.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid gap-6">
              {milestones.map((milestone, index) => (
                <Card key={index} className="border-l-4 border-l-accent">
                  <CardContent className="pt-6">
                    <div className="text-4xl font-bold text-accent mb-2">
                      {milestone.stat}
                    </div>
                    <div className="font-semibold text-foreground mb-1">
                      {milestone.label}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {milestone.description}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Values
            </h2>
            <p className="text-lg text-muted-foreground">
              These core values guide everything we do at The Juris Law Firm.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card key={index} className="text-center">
                  <CardContent className="pt-8">
                    <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="h-7 w-7 text-accent" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-3">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center">
              Our Approach to Medical Malpractice Cases
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12">
              We take a comprehensive, client-focused approach to every case we handle.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4 p-6 bg-secondary/30 rounded-lg">
                <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">
                    Thorough Investigation
                  </h3>
                  <p className="text-muted-foreground">
                    We leave no stone unturned in investigating your case. We obtain all
                    relevant medical records, consult with leading medical experts, and
                    build a comprehensive understanding of exactly what went wrong and why.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-6 bg-secondary/30 rounded-lg">
                <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">
                    Expert Medical Analysis
                  </h3>
                  <p className="text-muted-foreground">
                    Medical malpractice cases require medical expertise. We work with
                    respected physicians and specialists who can analyze your case and
                    provide expert testimony about the standard of care and how it was
                    breached.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-6 bg-secondary/30 rounded-lg">
                <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">
                    Full Damage Assessment
                  </h3>
                  <p className="text-muted-foreground">
                    We calculate the full value of your claim, including current and future
                    medical expenses, lost income, pain and suffering, and other damages.
                    We fight for compensation that truly reflects the impact of your
                    injuries.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-6 bg-secondary/30 rounded-lg">
                <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">
                    Aggressive Advocacy
                  </h3>
                  <p className="text-muted-foreground">
                    Hospitals and insurance companies have teams of lawyers protecting
                    their interests. We level the playing field with aggressive,
                    knowledgeable representation. We're prepared to take your case to trial
                    if that's what it takes to achieve a fair result.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-6 bg-secondary/30 rounded-lg">
                <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">
                    Clear Communication
                  </h3>
                  <p className="text-muted-foreground">
                    We keep you informed every step of the way. You'll always know the
                    status of your case, what's happening next, and what your options are.
                    We're always available to answer your questions.
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center mt-12">
              <Button asChild size="lg" className="gradient-accent text-primary-foreground">
                <Link href="/free-consultation">
                  Schedule Your Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner
        title="Ready to Learn More About Your Case?"
        description="Our experienced attorneys are here to help. Contact us today for a free, confidential consultation."
        buttonText="Contact Us Today"
        buttonHref="/contact"
      />
    </>
  );
}
