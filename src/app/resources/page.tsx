import { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CTABanner } from "@/components/sections/CTABanner";
import {
  ExternalLink,
  BookOpen,
  Building2,
  FileText,
  Shield,
  Users,
  Scale,
  Heart,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Medical Malpractice Resources | Educational Information",
  description:
    "Educational resources about medical malpractice, patient safety, and your legal rights. Find trusted information from government agencies and medical organizations.",
  openGraph: {
    title: "Medical Malpractice Resources | The Juris Law Firm",
    description:
      "Trusted educational resources about medical malpractice, patient safety, and understanding your legal rights.",
  },
};

const governmentResources = [
  {
    name: "Agency for Healthcare Research and Quality (AHRQ)",
    url: "https://www.ahrq.gov/topics/patient-safety.html",
    description:
      "Federal agency providing research on healthcare quality, patient safety, and medical errors. Offers data on diagnostic errors and patient safety initiatives.",
    category: "Patient Safety Research",
  },
  {
    name: "Centers for Disease Control and Prevention (CDC)",
    url: "https://www.cdc.gov/patient-safety/",
    description:
      "National public health institute with resources on healthcare-associated infections, medication safety, and patient safety data.",
    category: "Public Health Data",
  },
  {
    name: "Centers for Medicare & Medicaid Services (CMS)",
    url: "https://www.cms.gov/medicare/quality/nursing-home-improvement",
    description:
      "Federal data on nursing home quality ratings, inspection reports, and patient safety metrics for healthcare facilities.",
    category: "Facility Quality Data",
  },
  {
    name: "National Institutes of Health (NIH)",
    url: "https://www.ncbi.nlm.nih.gov/",
    description:
      "Access to medical research and peer-reviewed studies on medical errors, patient outcomes, and healthcare quality through PubMed.",
    category: "Medical Research",
  },
];

const medicalOrganizations = [
  {
    name: "The Joint Commission",
    url: "https://www.jointcommission.org/resources/patient-safety-topics/",
    description:
      "Independent organization that accredits healthcare facilities. Provides patient safety resources and hospital quality information.",
    category: "Hospital Accreditation",
  },
  {
    name: "National Patient Safety Foundation (IHI)",
    url: "https://www.ihi.org/topics/patient-safety",
    description:
      "Institute for Healthcare Improvement resources on patient safety, including research on preventing medical errors.",
    category: "Patient Safety Advocacy",
  },
  {
    name: "American Medical Association (AMA)",
    url: "https://www.ama-assn.org/delivering-care/patient-support-advocacy",
    description:
      "Professional medical organization with patient advocacy resources and information on standards of medical care.",
    category: "Medical Standards",
  },
  {
    name: "National Academy of Medicine",
    url: "https://nam.edu/programs/value-science-driven-health-care/",
    description:
      "Formerly Institute of Medicine, known for landmark reports on medical errors including 'To Err Is Human' which transformed patient safety awareness.",
    category: "Health Policy Research",
  },
];

const legalResources = [
  {
    name: "American Bar Association - Health Law Section",
    url: "https://www.americanbar.org/groups/health_law/",
    description:
      "Resources on health law, patient rights, and finding qualified medical malpractice attorneys.",
    category: "Legal Information",
  },
  {
    name: "FindLaw - Medical Malpractice",
    url: "https://www.findlaw.com/injury/medical-malpractice/",
    description:
      "General legal information about medical malpractice claims, including elements of a case and statute of limitations by state.",
    category: "Legal Education",
  },
  {
    name: "Nolo - Medical Malpractice",
    url: "https://www.nolo.com/legal-encyclopedia/medical-malpractice",
    description:
      "Plain-language legal guides explaining medical malpractice law, damages, and the claims process.",
    category: "Legal Guides",
  },
];

const patientAdvocacy = [
  {
    name: "Patient Advocate Foundation",
    url: "https://www.patientadvocate.org/",
    description:
      "National non-profit providing case management services and support for patients navigating the healthcare system.",
    category: "Patient Support",
  },
  {
    name: "National Patient Advocate Foundation",
    url: "https://www.npaf.org/",
    description:
      "Policy advocacy organization working to improve healthcare access, quality, and affordability for patients.",
    category: "Healthcare Policy",
  },
  {
    name: "Consumers Advancing Patient Safety (CAPS)",
    url: "https://www.patientsafety.org/",
    description:
      "Consumer-led organization focused on patient safety improvement and supporting those affected by medical harm.",
    category: "Patient Advocacy",
  },
];

const ResourceCard = ({
  resource,
}: {
  resource: { name: string; url: string; description: string; category: string };
}) => (
  <Card className="h-full hover:shadow-lg transition-shadow">
    <CardHeader>
      <div className="flex items-start justify-between gap-2">
        <div>
          <CardTitle className="text-lg leading-tight">{resource.name}</CardTitle>
          <CardDescription className="text-xs mt-1">{resource.category}</CardDescription>
        </div>
        <ExternalLink className="h-4 w-4 text-muted-foreground flex-shrink-0" />
      </div>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-muted-foreground mb-4">{resource.description}</p>
      <a
        href={resource.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-accent hover:underline font-medium inline-flex items-center gap-1"
      >
        Visit Resource
        <ArrowRight className="h-3 w-3" />
      </a>
    </CardContent>
  </Card>
);

export default function ResourcesPage() {
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Medical Malpractice Resources",
    description:
      "Educational resources about medical malpractice, patient safety, and legal rights.",
    provider: {
      "@type": "LegalService",
      name: "The Juris Law Firm",
      url: "https://attorneyformalpractice.com",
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
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 rounded-full text-accent text-sm font-medium mb-6">
              <BookOpen className="h-4 w-4" />
              Educational Resources
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Medical Malpractice Resources
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              We believe in empowering patients and families with knowledge. Below you'll
              find trusted resources from government agencies, medical organizations, and
              patient advocacy groups to help you understand medical malpractice, patient
              safety, and your legal rights.
            </p>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-6 bg-secondary/50 border-b">
        <div className="container mx-auto px-4 md:px-6">
          <p className="text-sm text-muted-foreground">
            <strong>Disclaimer:</strong> The following links are provided for educational
            purposes only and do not constitute legal advice. These are external websites
            not controlled by The Juris Law Firm. For advice specific to your situation,
            please{" "}
            <Link href="/free-consultation" className="text-accent hover:underline">
              contact us for a free consultation
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Government Resources */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Building2 className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                Government Agencies & Research
              </h2>
              <p className="text-muted-foreground">
                Official sources for patient safety data and medical research
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {governmentResources.map((resource, index) => (
              <ResourceCard key={index} resource={resource} />
            ))}
          </div>
        </div>
      </section>

      {/* Medical Organizations */}
      <section className="py-16 md:py-20 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Heart className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                Medical & Healthcare Organizations
              </h2>
              <p className="text-muted-foreground">
                Professional organizations focused on healthcare quality and safety
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {medicalOrganizations.map((resource, index) => (
              <ResourceCard key={index} resource={resource} />
            ))}
          </div>
        </div>
      </section>

      {/* Legal Resources */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Scale className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                Legal Information & Education
              </h2>
              <p className="text-muted-foreground">
                Resources for understanding medical malpractice law
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {legalResources.map((resource, index) => (
              <ResourceCard key={index} resource={resource} />
            ))}
          </div>
        </div>
      </section>

      {/* Patient Advocacy */}
      <section className="py-16 md:py-20 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Users className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                Patient Advocacy Organizations
              </h2>
              <p className="text-muted-foreground">
                Non-profits supporting patients and promoting healthcare safety
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {patientAdvocacy.map((resource, index) => (
              <ResourceCard key={index} resource={resource} />
            ))}
          </div>
        </div>
      </section>

      {/* Understanding Your Rights Section */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-accent/10 rounded-lg">
                <Shield className="h-6 w-6 text-accent" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                Understanding Your Rights
              </h2>
            </div>

            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p>
                If you believe you or a loved one has been harmed by medical negligence,
                understanding your rights is an important first step. Medical malpractice
                cases are complex and time-sensitive, with each state having its own
                statute of limitations that limits how long you have to file a claim.
              </p>

              <h3 className="text-foreground font-semibold mt-8 mb-4">
                Key Points to Understand:
              </h3>

              <ul className="space-y-3">
                <li>
                  <strong className="text-foreground">Statute of Limitations:</strong>{" "}
                  Most states have a deadline of 2-3 years from when the injury occurred
                  or was discovered. Missing this deadline can bar you from recovery.
                </li>
                <li>
                  <strong className="text-foreground">Standard of Care:</strong> Medical
                  malpractice requires proving that a healthcare provider failed to meet
                  the accepted standard of care in their field.
                </li>
                <li>
                  <strong className="text-foreground">Expert Testimony:</strong> Most
                  medical malpractice cases require testimony from medical experts who can
                  establish the standard of care and how it was breached.
                </li>
                <li>
                  <strong className="text-foreground">Types of Damages:</strong> You may
                  be entitled to compensation for medical expenses, lost wages, pain and
                  suffering, and other losses.
                </li>
                <li>
                  <strong className="text-foreground">Contingency Fees:</strong> Most
                  medical malpractice attorneys work on contingency, meaning you pay
                  nothing unless they win your case.
                </li>
              </ul>

              <div className="mt-8 p-6 bg-secondary/50 rounded-lg">
                <h4 className="text-foreground font-semibold mb-2">
                  Need Help Understanding Your Situation?
                </h4>
                <p className="mb-4">
                  While these resources provide valuable general information, every case
                  is unique. Our attorneys can review your specific situation and help you
                  understand your options.
                </p>
                <Button asChild className="gradient-accent text-primary-foreground">
                  <Link href="/free-consultation">
                    Get a Free Case Evaluation
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Pages */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
            Explore Our Practice Areas
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <Button asChild variant="outline" className="justify-start">
              <Link href="/practice-areas/misdiagnosis">
                <FileText className="h-4 w-4 mr-2" />
                Misdiagnosis
              </Link>
            </Button>
            <Button asChild variant="outline" className="justify-start">
              <Link href="/practice-areas/surgical-errors">
                <FileText className="h-4 w-4 mr-2" />
                Surgical Errors
              </Link>
            </Button>
            <Button asChild variant="outline" className="justify-start">
              <Link href="/practice-areas/birth-injuries">
                <FileText className="h-4 w-4 mr-2" />
                Birth Injuries
              </Link>
            </Button>
            <Button asChild variant="outline" className="justify-start">
              <Link href="/practice-areas/nursing-home-negligence">
                <FileText className="h-4 w-4 mr-2" />
                Nursing Home
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner
        title="Have Questions About Your Case?"
        description="Our experienced medical malpractice attorneys are here to help. Contact us for a free, confidential consultation."
        buttonText="Request Free Consultation"
        buttonHref="/free-consultation"
      />
    </>
  );
}
