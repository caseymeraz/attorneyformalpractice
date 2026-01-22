import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, BookOpen, Bell } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog | Medical Malpractice Legal Insights",
  description:
    "Educational articles and insights about medical malpractice law from The Juris Law Firm. Stay informed about your legal rights.",
};

export default function BlogPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 rounded-full text-accent text-sm font-medium mb-6">
              <BookOpen className="h-4 w-4" />
              Legal Insights
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Blog Coming Soon
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              We're working on creating educational content to help you understand medical malpractice law, your rights as a patient, and what to expect from the legal process.
            </p>
          </div>
        </div>
      </section>

      {/* Coming Soon Content */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            <Card className="text-center p-8 md:p-12">
              <CardContent className="pt-6">
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
                  <Bell className="h-8 w-8 text-accent" />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Articles in Development
                </h2>
                <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                  Our team is preparing informative articles covering topics like understanding medical malpractice claims, statutes of limitations, types of damages, and more. Check back soon for updates.
                </p>

                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    In the meantime, explore our resources:
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button asChild variant="outline">
                      <Link href="/resources">
                        View Resources
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button asChild className="gradient-accent text-primary-foreground">
                      <Link href="/free-consultation">
                        Free Consultation
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Topics Preview */}
            <div className="mt-12">
              <h3 className="text-xl font-semibold text-foreground mb-6 text-center">
                Upcoming Topics
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  "Understanding Medical Malpractice: The Basics",
                  "Statute of Limitations for Medical Malpractice Claims",
                  "What Damages Can You Recover?",
                  "How Medical Expert Witnesses Help Your Case",
                  "Steps in a Medical Malpractice Lawsuit",
                  "Common Types of Medical Errors",
                ].map((topic, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 bg-secondary/30 rounded-lg"
                  >
                    <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-medium text-accent">{index + 1}</span>
                    </div>
                    <span className="text-muted-foreground">{topic}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Have Questions Now?</h2>
            <p className="text-primary-foreground/80 mb-6">
              Don't wait for our blog—contact us today for a free consultation about your potential case.
            </p>
            <Button asChild size="lg" className="gradient-accent text-primary-foreground">
              <Link href="/free-consultation">
                Request Free Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
