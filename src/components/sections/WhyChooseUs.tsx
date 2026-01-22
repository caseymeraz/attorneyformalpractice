import { CheckCircle, Users, Scale, Clock, Award, Shield } from "lucide-react";

const reasons = [
  {
    icon: Scale,
    title: "Proven Track Record",
    description: "We have successfully represented hundreds of medical malpractice victims and secured substantial compensation for their injuries.",
  },
  {
    icon: Shield,
    title: "No Fee Unless We Win",
    description: "You pay nothing upfront. Our contingency fee arrangement means we only get paid if we win your case.",
  },
  {
    icon: Users,
    title: "Personalized Attention",
    description: "Every client works directly with an experienced attorney. We treat you like family, not just another case number.",
  },
  {
    icon: Clock,
    title: "Available 24/7",
    description: "Medical emergencies don't wait, and neither do we. We're available around the clock to answer your questions.",
  },
  {
    icon: Award,
    title: "Medical Expert Network",
    description: "We work with top medical experts who can analyze your case and provide compelling testimony on your behalf.",
  },
  {
    icon: CheckCircle,
    title: "Thorough Investigation",
    description: "We leave no stone unturned, conducting comprehensive investigations to build the strongest possible case.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose The Juris Law Firm?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              When you've been harmed by medical negligence, you need attorneys who understand
              both the legal complexities and the emotional toll of your situation. Here's what
              sets us apart.
            </p>

            <div className="space-y-6">
              {reasons.slice(0, 3).map((reason) => (
                <div key={reason.title} className="flex gap-4">
                  <div className="flex-shrink-0 p-2 bg-accent/10 rounded-lg h-fit">
                    <reason.icon className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{reason.title}</h3>
                    <p className="text-muted-foreground">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-6">
            {reasons.slice(3).map((reason) => (
              <div key={reason.title} className="flex gap-4">
                <div className="flex-shrink-0 p-2 bg-accent/10 rounded-lg h-fit">
                  <reason.icon className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{reason.title}</h3>
                  <p className="text-muted-foreground">{reason.description}</p>
                </div>
              </div>
            ))}

            {/* Highlight Box */}
            <div className="mt-8 p-6 bg-primary rounded-xl text-primary-foreground">
              <h3 className="font-bold text-xl mb-2">Ready to Get Started?</h3>
              <p className="text-primary-foreground/80 mb-4">
                Contact us today for a free, no-obligation consultation. We'll review your case
                and explain your legal options.
              </p>
              <div className="flex items-center gap-2 text-accent font-semibold">
                <CheckCircle className="h-5 w-5" />
                Free Consultation Available
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
