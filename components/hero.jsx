import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="w-full px-4 pt-20 pb-16 md:pt-32">
      <div className="mx-auto max-w-3xl text-center space-y-6">
        <span className="inline-flex items-center gap-2 rounded-full border bg-muted px-3 py-1 text-sm">
          <ShieldCheck className="h-4 w-4 text-primary" />
          Free for freshers in India
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
          Your job search <span className="text-primary">companion</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-muted-foreground">
          Build a resume, write cover letters and check job offers in simple
          words. No confusion, no cost.
        </p>
        <div className="flex justify-center gap-3">
          <Link href="/dashboard">
            <Button size="lg">
              Get started <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="#features">
            <Button size="lg" variant="outline">See what's inside</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}