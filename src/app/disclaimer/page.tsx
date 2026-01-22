import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Legal Disclaimer | The Juris Law Firm",
  description:
    "Legal disclaimer for The Juris Law Firm website. Important information about attorney advertising and limitations of website content.",
};

export default function DisclaimerPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Legal Disclaimer</h1>
            <p className="text-primary-foreground/80">
              Important information about this website and its content
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl prose prose-lg">
            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Attorney Advertising</h2>
            <p className="text-muted-foreground mb-4">
              This website is designed for general information only. The information presented at this site should not be construed to be formal legal advice nor the formation of a lawyer/client relationship.
            </p>
            <p className="text-muted-foreground mb-4">
              <strong>This is attorney advertising.</strong> The materials on this website have been prepared by The Juris Law Firm for informational purposes only and are not legal advice. This information is not intended to create, and receipt of it does not constitute, a lawyer-client relationship.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">No Attorney-Client Relationship</h2>
            <p className="text-muted-foreground mb-4">
              Viewing the information on this website, sending an email to The Juris Law Firm, or filling out a contact form does not create an attorney-client relationship. An attorney-client relationship with The Juris Law Firm is established only through a mutual written agreement.
            </p>
            <p className="text-muted-foreground mb-4">
              Do not send confidential information to us until you have established a formal attorney-client relationship with our firm. Sending confidential information before such a relationship is established does not create an attorney-client relationship and does not obligate us to keep your information confidential.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">No Guarantee of Results</h2>
            <p className="text-muted-foreground mb-4">
              Prior results do not guarantee a similar outcome. Each case is unique and must be evaluated on its own merits. The outcome of any legal matter depends on many factors, including the specific facts and circumstances of each case.
            </p>
            <p className="text-muted-foreground mb-4">
              Any testimonials or case results mentioned on this website represent the results obtained in those specific cases and should not be considered a guarantee, warranty, or prediction of the outcome of any other legal matter.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Information Accuracy</h2>
            <p className="text-muted-foreground mb-4">
              While we strive to provide accurate and up-to-date information, the law is constantly changing, and we make no warranties or representations as to the accuracy, completeness, or timeliness of the content on this website.
            </p>
            <p className="text-muted-foreground mb-4">
              The information on this website is provided "as is" without warranty of any kind. We do not warrant that the information will be error-free or that defects will be corrected.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Medical Information Disclaimer</h2>
            <p className="text-muted-foreground mb-4">
              Any medical information provided on this website is for general educational purposes only and should not be considered medical advice. This information is not intended to diagnose, treat, cure, or prevent any disease or medical condition.
            </p>
            <p className="text-muted-foreground mb-4">
              Always seek the advice of your physician or other qualified healthcare provider with any questions you may have regarding a medical condition.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Third-Party Content</h2>
            <p className="text-muted-foreground mb-4">
              This website may contain links to third-party websites or references to third-party content. We do not endorse, sponsor, or recommend any third-party content, and we are not responsible for the accuracy or availability of such content.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Jurisdictional Limitations</h2>
            <p className="text-muted-foreground mb-4">
              The Juris Law Firm is licensed to practice law in specific jurisdictions. Information on this website may not apply to all states or jurisdictions. The law varies by jurisdiction, and you should consult with an attorney licensed in your state for advice specific to your situation.
            </p>
            <p className="text-muted-foreground mb-4">
              This website is not intended to solicit clients in jurisdictions where we are not authorized to practice law.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Limitation of Liability</h2>
            <p className="text-muted-foreground mb-4">
              Under no circumstances shall The Juris Law Firm be liable for any direct, indirect, incidental, consequential, special, or exemplary damages arising out of or in connection with your use of this website or reliance on any information provided herein.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Contact Information</h2>
            <p className="text-muted-foreground mb-4">
              If you have questions about this disclaimer or our services, please{" "}
              <Link href="/contact" className="text-accent hover:underline">
                contact us
              </Link>{" "}
              through our website.
            </p>

            <div className="mt-8 p-6 bg-secondary/30 rounded-lg">
              <p className="text-sm text-muted-foreground">
                By using this website, you acknowledge that you have read and understood this disclaimer. If you do not agree with any part of this disclaimer, please do not use this website.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
