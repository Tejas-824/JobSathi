import Link from "next/link";
import { ArrowRight, ShieldCheck, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 pt-28 pb-16 md:pt-40 md:pb-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[500px] bg-gradient-to-b from-primary/10 to-transparent" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div className="space-y-6 text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-sm shadow-sm">
            <ShieldCheck className="h-4 w-4 text-primary" />
            Free for freshers in India
          </span>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Get the right job,{" "}
            <span className="gradient-title">safely</span>
          </h1>

          <p className="mx-auto max-w-xl text-lg text-muted-foreground lg:mx-0">
            Check job messages for scams, understand your offer letter, and
            build your resume. All in simple words, all free.
          </p>

          <div className="flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Link href="/dashboard">
              <Button size="lg" className="w-full sm:w-auto">
                Get started <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="#features">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                See the tools
              </Button>
            </Link>
          </div>
        </div>

        {/* Example card (static demo, not real data) */}
        <div className="mx-auto w-full max-w-md">
          <div className="rounded-2xl border bg-card p-5 shadow-xl">
            <p className="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Example: Job Scam Checker
            </p>
            <div className="rounded-lg bg-muted p-3 text-sm">
              "Pay ₹2000 registration fee to confirm your work-from-home job.
              Contact only on WhatsApp."
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-semibold">Scam risk: 92/100</span>
              <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-800">
                High
              </span>
            </div>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex gap-2">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                Asks for money before the job
              </li>
              <li className="flex gap-2">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                No interview, WhatsApp-only hiring
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                Next step: do not pay, report the number
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}