import { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { CheckCircle, Clock, Shield, Scale, Phone, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Free Consultation | Medical Malpractice Lawyers",
  description:
    "Request a free, confidential consultation with our experienced medical malpractice attorneys. No fee unless we win your case.",
  openGraph: {
    title: "Free Consultation | The Juris Law Firm",
    description:
      "Get a free case evaluation from experienced medical malpractice attorneys. No obligation, no fee unless we win.",
  },
};

const benefits = [
  {
    icon: Scale,
    title: "No Fee Unless We Win",
    description:
      "We work on a contingency fee basis. You pay nothing unless we successfully recover compensation for you.",
  },
  {
    icon: Shield,
    title: "Confidential Review",
    description:
      "Your information is protected by attorney-client privilege and kept strictly confidential.",
  },
  {
    icon: Clock,
    title: "Quick Response",
    description:
      "We respond to all consultation requests within 24 hours to discuss your potential case.",
  },
  {
    icon: FileText,
    title: "Honest Assessment",
    description:
      "We provide an honest evaluation of your case, including its strengths and potential challenges.",
  },
];

const process = [
  {
    step: 1,
    title: "Submit Your Information",
    description:
      "Fill out our secure consultation form with details about your situation. The more information you provide, the better we can evaluate your case.",
  },
  {
    step: 2,
    title: "Free Case Review",
    description:
      "One of our experienced medical malpractice attorneys will review your information and contact you within 24 hours to discuss your case.",
  },
  {
    step: 3,
    title: "Medical Records Analysis",
    description:
      "If we believe you have a potential case, we'll obtain and analyze your medical records with the help of our medical experts.",
  },
  {
    step: 4,
    title: "Strategic Planning",
    description:
      "If we take your case, we'll develop a comprehensive strategy to maximize your compensation while keeping you informed every step of the way.",
  },
];

export default function FreeConsultationPage() {
  // Schema markup
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Free Medical Malpractice Consultation",
    provider: {
      "@type": "LegalService",
      name: "The Juris Law Firm",
      url: "https://attorneyformalpractice.com",
    },
    description:
      "Free, confidential consultation with experienced medical malpractice attorneys.",
    areaServed: "United States",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description: "Free consultation, no fee unless we win",
    },
  };

  return (
    <>
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Request Your Free Consultation
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed mb-8">
              If you or a loved one has been injured due to medical negligence, our
              experienced attorneys are ready to help. Get a free, no-obligation case
              evaluation today.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-accent" />
                <span>No Fee Unless We Win</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-accent" />
                <span>Confidential Review</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-accent" />
                <span>24-Hour Response</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Form Column */}
            <div className="order-2 lg:order-1">
              <Card className="shadow-lg">
                <CardHeader className="bg-secondary/30">
                  <CardTitle className="text-2xl text-center">
                    Tell Us About Your Case
                  </CardTitle>
                  <p className="text-muted-foreground text-center">
                    Fill out the form below and we'll contact you within 24 hours.
                  </p>
                </CardHeader>
                <CardContent className="pt-6">
                  <ConsultationForm />
                </CardContent>
              </Card>
            </div>

            {/* Benefits Column */}
            <div className="order-1 lg:order-2 space-y-6">
              <h2 className="text-3xl font-bold text-foreground">
                Why Choose Our Free Consultation?
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We understand that deciding to pursue a medical malpractice case is a big
                decision. That's why we offer a free, no-obligation consultation to help
                you understand your options.
              </p>

              <div className="space-y-4">
                {benefits.map((benefit, index) => {
                  const IconComponent = benefit.icon;
                  return (
                    <div key={index} className="flex gap-4 p-4 bg-secondary/30 rounded-lg">
                      <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <IconComponent className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">
                          {benefit.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Happens Next?
            </h2>
            <p className="text-lg text-muted-foreground">
              Here's what you can expect after submitting your consultation request.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {process.map((item, index) => (
                <div key={index} className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-lg">
                      {item.step}
                    </div>
                    {index < process.length - 1 && (
                      <div className="w-0.5 h-full bg-accent/30 mt-4" />
                    )}
                  </div>
                  <div className="pb-8">
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Your Rights Matter to Us
            </h2>
            <p className="text-xl text-primary-foreground/80 leading-relaxed mb-8">
              Medical malpractice cases are complex, but you don't have to navigate this
              difficult time alone. Our experienced attorneys have helped countless
              families get the justice and compensation they deserve. Let us put our
              experience to work for you.
            </p>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-accent mb-2">Free</div>
                <div className="text-primary-foreground/70">Case Evaluation</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-accent mb-2">100%</div>
                <div className="text-primary-foreground/70">Contingency Fee</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-accent mb-2">24hr</div>
                <div className="text-primary-foreground/70">Response Time</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
