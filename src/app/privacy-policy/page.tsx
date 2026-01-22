import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | The Juris Law Firm",
  description:
    "Privacy policy for The Juris Law Firm website. Learn how we collect, use, and protect your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Privacy Policy</h1>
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
            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Introduction</h2>
            <p className="text-muted-foreground mb-4">
              The Juris Law Firm ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website attorneyformalpractice.com.
            </p>
            <p className="text-muted-foreground mb-4">
              Please read this Privacy Policy carefully. By accessing or using our website, you acknowledge that you have read, understood, and agree to be bound by this Privacy Policy.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Information We Collect</h2>

            <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Personal Information</h3>
            <p className="text-muted-foreground mb-4">
              We may collect personal information that you voluntarily provide to us when you:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
              <li>Fill out our contact or consultation request forms</li>
              <li>Subscribe to our newsletter or updates</li>
              <li>Contact us via email or other means</li>
            </ul>
            <p className="text-muted-foreground mb-4">
              This information may include your name, email address, phone number, and any details you provide about your legal matter.
            </p>

            <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Automatically Collected Information</h3>
            <p className="text-muted-foreground mb-4">
              When you visit our website, we may automatically collect certain information about your device and usage, including:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
              <li>IP address and browser type</li>
              <li>Operating system</li>
              <li>Pages visited and time spent on pages</li>
              <li>Referring website addresses</li>
              <li>Other diagnostic data</li>
            </ul>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">How We Use Your Information</h2>
            <p className="text-muted-foreground mb-4">
              We may use the information we collect for various purposes, including to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
              <li>Respond to your inquiries and consultation requests</li>
              <li>Evaluate potential legal matters</li>
              <li>Communicate with you about our services</li>
              <li>Improve our website and user experience</li>
              <li>Comply with legal obligations</li>
              <li>Protect against fraudulent or illegal activity</li>
            </ul>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Cookies and Tracking Technologies</h2>
            <p className="text-muted-foreground mb-4">
              We may use cookies, web beacons, and similar tracking technologies to collect information about your browsing activities. Cookies are small data files stored on your device that help us improve your experience on our website.
            </p>
            <p className="text-muted-foreground mb-4">
              You can set your browser to refuse all or some browser cookies or to alert you when cookies are being sent. If you disable or refuse cookies, some parts of our website may not function properly.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Third-Party Services</h2>
            <p className="text-muted-foreground mb-4">
              Our website may use third-party services that collect, monitor, and analyze information to help us improve our services. These may include:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
              <li>Google Analytics for website analytics</li>
              <li>Form submission services for processing contact requests</li>
              <li>Hosting and content delivery services</li>
            </ul>
            <p className="text-muted-foreground mb-4">
              These third parties have their own privacy policies addressing how they use such information.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Data Security</h2>
            <p className="text-muted-foreground mb-4">
              We implement appropriate technical and organizational security measures to protect your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Data Retention</h2>
            <p className="text-muted-foreground mb-4">
              We retain your personal information only for as long as necessary to fulfill the purposes for which it was collected, including to satisfy any legal, accounting, or reporting requirements.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Your Rights</h2>
            <p className="text-muted-foreground mb-4">
              Depending on your location, you may have certain rights regarding your personal information, including the right to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
              <li>Access and receive a copy of your personal information</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your personal information</li>
              <li>Object to or restrict processing of your information</li>
              <li>Withdraw consent where processing is based on consent</li>
            </ul>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Children's Privacy</h2>
            <p className="text-muted-foreground mb-4">
              Our website is not intended for children under 18 years of age. We do not knowingly collect personal information from children under 18. If you believe we have collected information from a child under 18, please contact us immediately.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Changes to This Privacy Policy</h2>
            <p className="text-muted-foreground mb-4">
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date. You are advised to review this Privacy Policy periodically for any changes.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Contact Us</h2>
            <p className="text-muted-foreground mb-4">
              If you have any questions about this Privacy Policy or our privacy practices, please contact us through our website's contact form.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
