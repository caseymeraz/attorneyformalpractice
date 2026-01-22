"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Loader2, AlertCircle } from "lucide-react";

interface ConsultationFormProps {
  className?: string;
  variant?: "default" | "dark";
}

export function ConsultationForm({ className = "", variant = "default" }: ConsultationFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      message: formData.get("message") as string,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      setIsSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again or contact us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isDark = variant === "dark";
  const inputClass = isDark
    ? "bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:border-accent"
    : "";
  const labelClass = isDark ? "text-primary-foreground" : "";

  if (isSubmitted) {
    return (
      <div className={`text-center py-8 ${className}`}>
        <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 ${isDark ? "bg-accent/20" : "bg-accent/10"}`}>
          <CheckCircle className="h-8 w-8 text-accent" />
        </div>
        <h3 className={`text-xl font-semibold mb-2 ${isDark ? "text-primary-foreground" : ""}`}>
          Thank You!
        </h3>
        <p className={isDark ? "text-primary-foreground/80" : "text-muted-foreground"}>
          We've received your consultation request. One of our attorneys will contact you within 24 hours to discuss your case.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={className}>
      <div className="space-y-4">
        <div>
          <Label htmlFor="name" className={labelClass}>
            Full Name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="name"
            name="name"
            type="text"
            placeholder="John Smith"
            required
            className={inputClass}
          />
        </div>

        <div>
          <Label htmlFor="email" className={labelClass}>
            Email Address <span className="text-destructive">*</span>
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="john@example.com"
            required
            className={inputClass}
          />
        </div>

        <div>
          <Label htmlFor="phone" className={labelClass}>
            Phone Number <span className="text-destructive">*</span>
          </Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="(555) 123-4567"
            required
            className={inputClass}
          />
        </div>

        <div>
          <Label htmlFor="message" className={labelClass}>
            Tell Us About Your Case
          </Label>
          <Textarea
            id="message"
            name="message"
            placeholder="Please briefly describe what happened and how we can help you..."
            rows={4}
            className={inputClass}
          />
        </div>

        {error && (
          <div className="flex items-center gap-2 text-destructive text-sm">
            <AlertCircle className="h-4 w-4" />
            {error}
          </div>
        )}

        <Button
          type="submit"
          disabled={isSubmitting}
          className={`w-full h-12 text-lg font-semibold ${isDark ? "bg-accent text-accent-foreground hover:bg-accent/90" : "gradient-accent text-primary-foreground"}`}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Sending...
            </>
          ) : (
            "Get Free Consultation"
          )}
        </Button>

        <p className={`text-xs text-center ${isDark ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
          By submitting this form, you agree to our privacy policy. Your information will be kept confidential.
        </p>
      </div>
    </form>
  );
}
