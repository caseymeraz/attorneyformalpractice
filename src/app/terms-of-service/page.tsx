import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | The Juris Law Firm",
  description:
    "Terms of service for The Juris Law Firm website. Please read these terms carefully before using our website.",
};

export default function TermsOfServicePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Terms of Service</h1>
            <p className="text-primary-foreground/80">
              Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl prose prose-lg">
            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Agreement to Terms</h2>
            <p className="text-muted-foreground mb-4">
              By accessing or using the website of The Juris Law Firm ("we," "our," or "us") at attorneyformalpractice.com, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you may not access the website.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">No Attorney-Client Relationship</h2>
            <p className="text-muted-foreground mb-4">
              <strong>Important:</strong> Use of this website, including submission of a contact form or consultation request, does not create an attorney-client relationship between you and The Juris Law Firm. An attorney-client relationship is only formed when:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
              <li>We have formally agreed to represent you</li>
              <li>A written engagement agreement has been signed by both parties</li>
              <li>We have conducted a conflict check and determined we can represent you</li>
            </ul>
            <p className="text-muted-foreground mb-4">
              Until such a relationship is established, any information you provide is not protected by attorney-client privilege, and you should not send us any confidential information.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">No Legal Advice</h2>
            <p className="text-muted-foreground mb-4">
              The information provided on this website is for general informational purposes only and does not constitute legal advice. The information on this website should not be relied upon as a substitute for legal advice from a qualified attorney licensed in your jurisdiction.
            </p>
            <p className="text-muted-foreground mb-4">
              Every legal situation is unique, and the information provided on this website may not apply to your specific circumstances. You should consult with a qualified attorney before making any legal decisions or taking any action based on information found on this website.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Use of Website</h2>
            <p className="text-muted-foreground mb-4">
              You agree to use this website only for lawful purposes and in accordance with these Terms of Service. You agree not to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
              <li>Use the website in any way that violates any applicable law or regulation</li>
              <li>Use the website to transmit any harmful, threatening, or objectionable material</li>
              <li>Attempt to gain unauthorized access to any portion of the website</li>
              <li>Interfere with the proper working of the website</li>
              <li>Use any automated means to access the website without our permission</li>
            </ul>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Intellectual Property</h2>
            <p className="text-muted-foreground mb-4">
              All content on this website, including text, graphics, logos, images, and software, is the property of The Juris Law Firm or its content suppliers and is protected by copyright and other intellectual property laws. You may not reproduce, distribute, modify, or create derivative works from any content on this website without our prior written permission.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Third-Party Links</h2>
            <p className="text-muted-foreground mb-4">
              This website may contain links to third-party websites or resources. These links are provided for your convenience only. We have no control over the content of these external sites and are not responsible for their content, privacy policies, or practices. The inclusion of any link does not imply endorsement by The Juris Law Firm.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Disclaimer of Warranties</h2>
            <p className="text-muted-foreground mb-4">
              THIS WEBSITE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT ANY WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED. WE DISCLAIM ALL WARRANTIES, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
            </p>
            <p className="text-muted-foreground mb-4">
              We do not warrant that the website will be uninterrupted, error-free, or free of viruses or other harmful components. We do not warrant the accuracy or completeness of any information on this website.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Limitation of Liability</h2>
            <p className="text-muted-foreground mb-4">
              TO THE FULLEST EXTENT PERMITTED BY LAW, THE JURIS LAW FIRM SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING OUT OF OR RELATED TO YOUR USE OF THIS WEBSITE, REGARDLESS OF WHETHER SUCH DAMAGES ARE BASED ON WARRANTY, CONTRACT, TORT, OR ANY OTHER LEGAL THEORY.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Indemnification</h2>
            <p className="text-muted-foreground mb-4">
              You agree to indemnify and hold harmless The Juris Law Firm and its attorneys, employees, and agents from any claims, damages, losses, or expenses arising out of your use of this website or your violation of these Terms of Service.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Governing Law</h2>
            <p className="text-muted-foreground mb-4">
              These Terms of Service shall be governed by and construed in accordance with the laws of the United States, without regard to its conflict of law provisions.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Changes to Terms</h2>
            <p className="text-muted-foreground mb-4">
              We reserve the right to modify these Terms of Service at any time. We will notify you of any changes by posting the new Terms of Service on this page and updating the "Last updated" date. Your continued use of the website after any changes constitutes your acceptance of the new terms.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Contact Us</h2>
            <p className="text-muted-foreground mb-4">
              If you have any questions about these Terms of Service, please contact us through our website's contact form.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
