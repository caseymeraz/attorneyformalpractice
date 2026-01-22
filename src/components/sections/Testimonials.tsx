import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Sarah M.",
    location: "Medical Malpractice Case",
    content: "After my surgery went wrong, I didn't know where to turn. The Juris Law Firm not only won my case but helped me through the entire process with compassion and professionalism. I can't thank them enough.",
    rating: 5,
  },
  {
    name: "Robert J.",
    location: "Misdiagnosis Case",
    content: "My mother's cancer was misdiagnosed for over a year. The attorneys at The Juris Law Firm fought tirelessly to hold the hospital accountable. They truly care about their clients.",
    rating: 5,
  },
  {
    name: "Maria L.",
    location: "Birth Injury Case",
    content: "When our daughter was injured during delivery, we were devastated. The team at The Juris Law Firm helped us secure the resources we need for her ongoing care. They treated us like family.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-muted-foreground">
            We measure our success by the lives we help rebuild. Here's what some of our
            clients have to say about working with us.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative">
              <CardContent className="pt-8">
                {/* Quote Icon */}
                <div className="absolute -top-4 left-6">
                  <div className="p-2 bg-accent rounded-full">
                    <Quote className="h-5 w-5 text-primary-foreground" />
                  </div>
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="border-t pt-4">
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-accent text-accent" />
              ))}
            </div>
            <span className="text-sm">5.0 Average Rating</span>
          </div>
          <div className="h-4 w-px bg-border hidden sm:block" />
          <div className="text-sm">Trusted by Hundreds of Families</div>
          <div className="h-4 w-px bg-border hidden sm:block" />
          <div className="text-sm">Free Consultations Available</div>
        </div>
      </div>
    </section>
  );
}
