import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Stethoscope, Scissors, Building2, Baby, Heart, Pill, Syringe } from "lucide-react";

const practiceAreas = [
  {
    title: "Misdiagnosis",
    href: "/practice-areas/misdiagnosis",
    description: "When doctors fail to correctly identify your condition, leading to delayed or improper treatment.",
    icon: Stethoscope,
  },
  {
    title: "Surgical Errors",
    href: "/practice-areas/surgical-errors",
    description: "Mistakes made during surgical procedures including wrong-site surgery, nerve damage, and retained instruments.",
    icon: Scissors,
  },
  {
    title: "Nursing Home Negligence",
    href: "/practice-areas/nursing-home-negligence",
    description: "Abuse, neglect, and inadequate care in nursing homes and assisted living facilities.",
    icon: Building2,
  },
  {
    title: "Birth Injuries",
    href: "/practice-areas/birth-injuries",
    description: "Injuries to mother or child during pregnancy, labor, or delivery due to medical negligence.",
    icon: Baby,
  },
  {
    title: "Wrongful Death",
    href: "/practice-areas/wrongful-death",
    description: "When medical negligence results in the tragic loss of a loved one.",
    icon: Heart,
  },
  {
    title: "Medication Errors",
    href: "/practice-areas/medication-errors",
    description: "Wrong medications, incorrect dosages, or dangerous drug interactions caused by healthcare providers.",
    icon: Pill,
  },
  {
    title: "Anesthesia Errors",
    href: "/practice-areas/anesthesia-errors",
    description: "Mistakes during anesthesia administration leading to serious complications or death.",
    icon: Syringe,
  },
];

export function PracticeAreasGrid() {
  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Medical Malpractice Cases We Handle
          </h2>
          <p className="text-lg text-muted-foreground">
            Our attorneys have extensive experience handling all types of medical malpractice cases.
            We understand the complex medical and legal issues involved and fight aggressively for our clients.
          </p>
        </div>

        {/* Practice Area Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {practiceAreas.map((area) => (
            <Link key={area.href} href={area.href} className="group">
              <Card className="h-full transition-all duration-300 hover:shadow-lg hover:border-accent/50 hover:-translate-y-1">
                <CardHeader>
                  <div className="p-3 bg-accent/10 rounded-lg w-fit mb-3 group-hover:bg-accent/20 transition-colors">
                    <area.icon className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-accent transition-colors">
                    {area.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {area.description}
                  </CardDescription>
                  <div className="mt-4 flex items-center text-accent font-medium text-sm">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-10">
          <Link
            href="/practice-areas"
            className="inline-flex items-center text-accent font-semibold hover:underline"
          >
            View All Practice Areas
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
