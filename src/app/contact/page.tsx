import { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { CTABanner } from "@/components/sections/CTABanner";
import { Mail, Clock, MessageSquare, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | Medical Malpractice Attorneys",
  description:
    "Contact The Juris Law Firm. Our experienced medical malpractice attorneys are ready to discuss your case. Free consultation available.",
  openGraph: {
    title: "Contact Us | The Juris Law Firm",
    description:
      "Get in touch with our experienced medical malpractice attorneys. Free consultation available.",
  },
};

export default function ContactPage() {
  // Schema markup
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: "The Juris Law Firm",
    url: "https://attorneyformalpractice.com",
    description:
      "Experienced medical malpractice attorneys fighting for victims of medical negligence.",
    areaServed: "United States",
    serviceType: "Medical Malpractice Law",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      availableLanguage: "English",
    },
  };

  return (
    <>
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              Have questions about a potential medical malpractice case? We're here to
              help. Reach out to us using the form below, and one of our attorneys will
              respond within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info Column */}
            <div className="lg:col-span-1 space-y-6">
              <h2 className="text-2xl font-bold text-foreground">Get in Touch</h2>
              <p className="text-muted-foreground">
                Our team of experienced medical malpractice attorneys is ready to listen
                to your story and help you understand your legal options.
              </p>

              {/* Contact Methods */}
              <div className="space-y-4">
                <Card>
                  <CardContent className="flex items-start gap-4 pt-6">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Contact Form</h3>
                      <p className="text-sm text-muted-foreground">
                        Fill out the form and we'll respond within 24 hours.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="flex items-start gap-4 pt-6">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Response Time</h3>
                      <p className="text-sm text-muted-foreground">
                        We respond to all inquiries within 24 hours, often sooner.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="flex items-start gap-4 pt-6">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Confidential</h3>
                      <p className="text-sm text-muted-foreground">
                        All communications are confidential and protected by
                        attorney-client privilege.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Links */}
              <Card className="bg-secondary/30">
                <CardHeader>
                  <CardTitle className="text-lg">Quick Links</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button asChild variant="ghost" className="w-full justify-start">
                    <Link href="/free-consultation">
                      Free Consultation
                      <ArrowRight className="ml-auto h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="ghost" className="w-full justify-start">
                    <Link href="/practice-areas">
                      Practice Areas
                      <ArrowRight className="ml-auto h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="ghost" className="w-full justify-start">
                    <Link href="/about">
                      About Our Firm
                      <ArrowRight className="ml-auto h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-2">
              <Card className="shadow-lg">
                <CardHeader className="bg-secondary/30">
                  <CardTitle className="text-2xl">Send Us a Message</CardTitle>
                  <p className="text-muted-foreground">
                    Tell us about your situation and we'll get back to you promptly.
                  </p>
                </CardHeader>
                <CardContent className="pt-6">
                  <ConsultationForm />
                </CardContent>
              </Card>

              {/* Note about free consultation */}
              <div className="mt-6 p-6 bg-accent/10 rounded-lg">
                <h3 className="font-semibold text-foreground mb-2">
                  Looking for a Free Case Evaluation?
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  If you believe you have a medical malpractice case and want a detailed
                  evaluation, visit our Free Consultation page for more information about
                  our process.
                </p>
                <Button asChild variant="outline">
                  <Link href="/free-consultation">
                    Request Free Consultation
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner
        title="Ready to Discuss Your Case?"
        description="Our experienced medical malpractice attorneys are standing by to help. There's no fee unless we win your case."
        buttonText="Get Started Today"
        buttonHref="/free-consultation"
        variant="accent"
      />
    </>
  );
}
