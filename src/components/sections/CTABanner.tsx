import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface CTABannerProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
  variant?: "primary" | "accent";
}

export function CTABanner({
  title = "Ready to Discuss Your Case?",
  description = "Our experienced medical malpractice attorneys are here to help. Get a free, confidential consultation today.",
  buttonText = "Get Your Free Consultation",
  buttonHref = "/free-consultation",
  variant = "primary",
}: CTABannerProps) {
  const bgClass = variant === "accent" ? "gradient-accent" : "bg-primary";

  return (
    <section className={`${bgClass} text-primary-foreground py-16 md:py-20`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
          <p className="text-lg text-primary-foreground/80 mb-8 leading-relaxed">
            {description}
          </p>
          <Button
            asChild
            size="lg"
            className={`${
              variant === "accent"
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "bg-accent text-accent-foreground hover:bg-accent/90"
            } font-semibold text-lg px-8 h-14`}
          >
            <Link href={buttonHref}>
              {buttonText}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <p className="mt-6 text-sm text-primary-foreground/60">
            No fee unless we win your case. Free consultations available 24/7.
          </p>
        </div>
      </div>
    </section>
  );
}
