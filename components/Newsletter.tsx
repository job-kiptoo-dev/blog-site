"use client"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, CheckCircle } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="py-16 lg:py-24 bg-charcoal relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="container relative">
        <div className="max-w-2xl mx-auto text-center">
          {/* Icon */}
          <div className="w-16 h-16 mx-auto mb-6 rounded-full gradient-hero flex items-center justify-center shadow-glow">
            <Mail className="w-7 h-7 text-primary-foreground" />
          </div>

          {/* Content */}
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-primary-foreground mb-4">
            Stay Informed
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 font-body">
            Get the most important Africa stories delivered to your inbox every
            morning. Join 50,000+ readers who trust AOG Online.
          </p>

          {/* Form */}
          {isSubmitted ? (
            <div className="flex items-center justify-center gap-3 text-accent animate-fade-in">
              <CheckCircle className="w-6 h-6" />
              <span className="text-lg font-medium">
                Thank you for subscribing!
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 h-12 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:border-primary"
              />
              <Button
                type="submit"
                size="lg"
                className="h-12 px-8 font-semibold"
              >
                Subscribe
              </Button>
            </form>
          )}

          {/* Privacy note */}
          <p className="text-sm text-primary-foreground/60 mt-4 font-body">
            No spam, ever. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
}
