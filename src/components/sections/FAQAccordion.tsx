"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQ {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  faqs?: FAQ[];
  title?: string;
  description?: string;
}

const defaultFaqs: FAQ[] = [
  {
    question: "How do I know if I have a medical malpractice case?",
    answer: "A medical malpractice case typically requires four elements: a doctor-patient relationship existed, the healthcare provider was negligent (failed to meet the standard of care), that negligence caused your injury, and you suffered damages as a result. If you believe a medical professional's mistake caused you harm, contact us for a free case evaluation. We can review your medical records and determine if you have a viable claim.",
  },
  {
    question: "What is the statute of limitations for medical malpractice?",
    answer: "The statute of limitations varies by state, typically ranging from 1 to 6 years from the date of the injury or when you discovered (or should have discovered) the injury. Some states have special rules for minors or cases involving foreign objects left in the body. It's crucial to consult with an attorney as soon as possible to ensure you don't miss important deadlines.",
  },
  {
    question: "How much does it cost to hire a medical malpractice lawyer?",
    answer: "We work on a contingency fee basis, which means you pay nothing upfront and no fees unless we win your case. Our fee is a percentage of the settlement or verdict amount. This arrangement allows everyone access to quality legal representation regardless of their financial situation. We also advance all case costs and are only reimbursed if we recover money for you.",
  },
  {
    question: "What damages can I recover in a medical malpractice lawsuit?",
    answer: "Victims of medical malpractice may recover economic damages (medical expenses, lost wages, future care costs), non-economic damages (pain and suffering, emotional distress, loss of enjoyment of life), and in some cases, punitive damages designed to punish particularly egregious conduct. The specific damages available depend on your situation and state law.",
  },
  {
    question: "How long does a medical malpractice case take?",
    answer: "Medical malpractice cases are complex and can take anywhere from several months to several years to resolve. The timeline depends on factors like the complexity of the medical issues, the amount of discovery needed, whether the case settles or goes to trial, and court scheduling. We work diligently to resolve cases as efficiently as possible while maximizing your compensation.",
  },
  {
    question: "What is the difference between medical malpractice and negligence?",
    answer: "Medical malpractice is a specific type of negligence that occurs in healthcare settings. While negligence generally means failing to act with reasonable care, medical malpractice specifically involves healthcare providers failing to meet the accepted standard of care in their profession. Proving medical malpractice requires showing what a competent healthcare provider would have done in similar circumstances.",
  },
];

export function FAQAccordion({ faqs = defaultFaqs, title, description }: FAQAccordionProps) {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {title || "Frequently Asked Questions"}
            </h2>
            <p className="text-lg text-muted-foreground">
              {description || "Get answers to common questions about medical malpractice cases. If you don't see your question here, contact us for a free consultation."}
            </p>
          </div>

          {/* FAQ Accordion */}
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-lg font-medium hover:text-accent">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* CTA Below FAQ */}
          <div className="mt-10 text-center p-6 bg-secondary/50 rounded-xl">
            <p className="text-foreground mb-2">
              <strong>Still have questions?</strong>
            </p>
            <p className="text-muted-foreground">
              Our attorneys are here to help. Contact us for a free, no-obligation consultation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
