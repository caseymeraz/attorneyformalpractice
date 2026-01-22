import { Hero } from "@/components/sections/Hero";
import { PracticeAreasGrid } from "@/components/sections/PracticeAreasGrid";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { CTABanner } from "@/components/sections/CTABanner";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// JSON-LD Schema for SEO
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "The Juris Law Firm",
  description:
    "Experienced medical malpractice attorneys fighting for victims of medical negligence. Free consultations available. No fee unless we win.",
  url: "https://attorneyformalpractice.com",
  areaServed: "United States",
  serviceType: "Medical Malpractice Law",
  priceRange: "Free Consultation",
  knowsAbout: [
    "Medical Malpractice",
    "Surgical Errors",
    "Misdiagnosis",
    "Birth Injuries",
    "Nursing Home Negligence",
    "Wrongful Death",
    "Medication Errors",
    "Anesthesia Errors",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I know if I have a medical malpractice case?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A medical malpractice case typically requires four elements: a doctor-patient relationship existed, the healthcare provider was negligent (failed to meet the standard of care), that negligence caused your injury, and you suffered damages as a result.",
      },
    },
    {
      "@type": "Question",
      name: "What is the statute of limitations for medical malpractice?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The statute of limitations varies by state, typically ranging from 1 to 6 years from the date of the injury or when you discovered (or should have discovered) the injury.",
      },
    },
    {
      "@type": "Question",
      name: "How much does it cost to hire a medical malpractice lawyer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We work on a contingency fee basis, which means you pay nothing upfront and no fees unless we win your case. Our fee is a percentage of the settlement or verdict amount.",
      },
    },
    {
      "@type": "Question",
      name: "What damages can I recover in a medical malpractice lawsuit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Victims of medical malpractice may recover economic damages (medical expenses, lost wages, future care costs), non-economic damages (pain and suffering, emotional distress, loss of enjoyment of life), and in some cases, punitive damages.",
      },
    },
    {
      "@type": "Question",
      name: "How long does a medical malpractice case take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Medical malpractice cases are complex and can take anywhere from several months to several years to resolve. The timeline depends on factors like the complexity of the medical issues, the amount of discovery needed, and whether the case settles or goes to trial.",
      },
    },
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "The Juris Law Firm",
  url: "https://attorneyformalpractice.com",
  description: "Medical Malpractice Attorneys Fighting for Justice",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://attorneyformalpractice.com/search?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

export default function Home() {
  return (
    <>
      {/* JSON-LD Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />

      {/* Hero Section */}
      <Hero />

      {/* Practice Areas Section */}
      <PracticeAreasGrid />

      {/* Why Choose Us Section */}
      <WhyChooseUs />

      {/* Testimonials Section */}
      <Testimonials />

      {/* FAQ Section */}
      <FAQAccordion />

      {/* Consultation Form Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Get Your Free Case Evaluation
              </h2>
              <p className="text-lg text-primary-foreground/80 mb-8 leading-relaxed">
                If you or a loved one has been injured due to medical negligence, you deserve
                experienced legal representation. Our dedicated team of medical malpractice
                attorneys is ready to fight for the compensation you deserve.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-accent-foreground text-sm font-bold">✓</span>
                  </div>
                  <p className="text-primary-foreground/90">
                    <strong>No Fee Unless We Win</strong> — You pay nothing unless we
                    successfully recover compensation for you.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-accent-foreground text-sm font-bold">✓</span>
                  </div>
                  <p className="text-primary-foreground/90">
                    <strong>Free Consultation</strong> — Discuss your case with an experienced
                    attorney at no cost to you.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-accent-foreground text-sm font-bold">✓</span>
                  </div>
                  <p className="text-primary-foreground/90">
                    <strong>Confidential Review</strong> — Your information is kept strictly
                    confidential and secure.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <Card className="bg-primary-foreground text-foreground">
              <CardHeader>
                <CardTitle className="text-2xl text-center">
                  Request Your Free Consultation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ConsultationForm />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <CTABanner
        title="Don't Wait to Seek Justice"
        description="Statutes of limitations apply to medical malpractice cases. Contact us today to ensure your rights are protected."
        buttonText="Start Your Free Case Review"
        buttonHref="/free-consultation"
        variant="accent"
      />
    </>
  );
}
