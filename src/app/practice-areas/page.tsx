import { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CTABanner } from "@/components/sections/CTABanner";
import {
  Stethoscope,
  Syringe,
  Home,
  Baby,
  HeartOff,
  Pill,
  Wind,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Medical Malpractice Practice Areas",
  description:
    "Our experienced attorneys handle all types of medical malpractice cases including misdiagnosis, surgical errors, birth injuries, nursing home negligence, and more.",
  openGraph: {
    title: "Medical Malpractice Practice Areas | The Juris Law Firm",
    description:
      "Comprehensive legal representation for victims of medical negligence across all practice areas.",
  },
};

const practiceAreas = [
  {
    title: "Misdiagnosis",
    slug: "misdiagnosis",
    icon: Stethoscope,
    shortDescription:
      "When doctors fail to correctly diagnose a condition, it can lead to delayed treatment, incorrect treatment, or no treatment at all.",
    description:
      "Misdiagnosis is one of the most common forms of medical malpractice. When a healthcare provider fails to correctly identify your condition, the consequences can be devastating. Delayed or incorrect treatment can allow conditions to worsen, cause unnecessary suffering, or even lead to death.",
  },
  {
    title: "Surgical Errors",
    slug: "surgical-errors",
    icon: Syringe,
    shortDescription:
      "Surgical mistakes including wrong-site surgery, anesthesia errors, and post-operative complications caused by negligence.",
    description:
      "Surgical errors can have life-altering consequences. From operating on the wrong body part to leaving surgical instruments inside patients, these preventable mistakes represent serious breaches of the standard of care that surgeons owe their patients.",
  },
  {
    title: "Nursing Home Negligence",
    slug: "nursing-home-negligence",
    icon: Home,
    shortDescription:
      "Abuse, neglect, and inadequate care of elderly residents in nursing homes and assisted living facilities.",
    description:
      "Our elderly loved ones deserve compassionate, quality care. When nursing homes fail to provide adequate supervision, nutrition, medical care, or protection from abuse, they must be held accountable for the harm they cause.",
  },
  {
    title: "Birth Injuries",
    slug: "birth-injuries",
    icon: Baby,
    shortDescription:
      "Injuries to mothers or babies during pregnancy, labor, or delivery due to medical negligence.",
    description:
      "The birth of a child should be a joyous occasion. When medical negligence during pregnancy, labor, or delivery causes injuries to mother or child, families may face a lifetime of medical expenses, care needs, and emotional trauma.",
  },
  {
    title: "Wrongful Death",
    slug: "wrongful-death",
    icon: HeartOff,
    shortDescription:
      "When medical negligence results in the death of a patient, families may be entitled to compensation.",
    description:
      "Losing a loved one due to medical negligence is a devastating experience. Wrongful death claims allow surviving family members to seek compensation for their loss and hold negligent healthcare providers accountable.",
  },
  {
    title: "Medication Errors",
    slug: "medication-errors",
    icon: Pill,
    shortDescription:
      "Prescribing wrong medications, incorrect dosages, or dangerous drug interactions caused by healthcare provider negligence.",
    description:
      "Medication errors can occur at any point in the healthcare process—from prescribing to dispensing to administering medications. These preventable mistakes can cause serious harm, adverse reactions, or death.",
  },
  {
    title: "Anesthesia Errors",
    slug: "anesthesia-errors",
    icon: Wind,
    shortDescription:
      "Negligent administration of anesthesia leading to awareness during surgery, brain damage, or death.",
    description:
      "Anesthesia requires precise calculations and careful monitoring. Errors in dosage, failure to review patient history, or inadequate monitoring can lead to catastrophic outcomes including brain damage, cardiac arrest, or death.",
  },
];

export default function PracticeAreasPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Medical Malpractice Practice Areas
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              Our experienced medical malpractice attorneys handle a wide range of cases
              involving healthcare provider negligence. Whatever type of medical mistake
              harmed you or your loved one, we have the expertise to fight for the
              compensation you deserve.
            </p>
          </div>
        </div>
      </section>

      {/* Practice Areas Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {practiceAreas.map((area) => {
              const IconComponent = area.icon;
              return (
                <Card
                  key={area.slug}
                  className="group hover:shadow-lg transition-all duration-300 hover:border-accent"
                >
                  <CardContent className="p-6">
                    <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                      <IconComponent className="h-7 w-7 text-accent" />
                    </div>
                    <h2 className="text-xl font-bold text-foreground mb-3">
                      {area.title}
                    </h2>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {area.shortDescription}
                    </p>
                    <Button asChild variant="link" className="p-0 h-auto text-accent">
                      <Link href={`/practice-areas/${area.slug}`}>
                        Learn More
                        <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Experience Matters */}
      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center">
              Why Experience Matters in Medical Malpractice Cases
            </h2>
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p>
                Medical malpractice cases are among the most complex areas of personal injury
                law. They require not only legal expertise but also a deep understanding of
                medical procedures, standards of care, and the ability to work with medical
                experts to build a compelling case.
              </p>
              <p>
                At The Juris Law Firm, our attorneys have decades of combined experience
                handling medical malpractice claims. We understand the tactics that hospitals,
                doctors, and their insurance companies use to avoid responsibility, and we
                know how to counter them effectively.
              </p>
              <p>
                When you choose us to represent you, you're getting a team that will:
              </p>
              <ul>
                <li>Thoroughly investigate your case and gather all relevant evidence</li>
                <li>Consult with top medical experts to establish the standard of care</li>
                <li>Calculate the full value of your damages, including future needs</li>
                <li>Negotiate aggressively with insurance companies</li>
                <li>Take your case to trial if necessary to achieve justice</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTABanner
        title="Injured by Medical Negligence?"
        description="Our attorneys are ready to evaluate your case at no cost. Contact us today for a free, confidential consultation."
        buttonText="Get Your Free Consultation"
        buttonHref="/free-consultation"
      />
    </>
  );
}
