import Link from "next/link";
import {
  FileText,
  PenLine,
  ShieldAlert,
  ScrollText,
  GitBranch,
  ClipboardList,
  ArrowRight,
  IndianRupee,
  Languages,
  Lock,
} from "lucide-react";
import HeroSection from "@/components/hero";
import { Button } from "@/components/ui/button";

const features = [
  { icon: ShieldAlert, title: "Job Scam Checker", desc: "Paste a job message and see the red flags before you reply.", href: "/scam-checker", color: "text-red-500 bg-red-500/10" },
  { icon: ScrollText, title: "Offer Letter Explainer", desc: "Understand salary, notice period and bond in simple words.", href: "/offer-explainer", color: "text-amber-500 bg-amber-500/10" },
  { icon: GitBranch, title: "GitHub Reviewer", desc: "See your GitHub like a recruiter does, with a score and tips.", href: "/github-reviewer", color: "text-violet-500 bg-violet-500/10" },
  { icon: FileText, title: "Resume Builder", desc: "Fill a simple form and download a clean PDF resume.", href: "/resume", color: "text-blue-500 bg-blue-500/10" },
  { icon: PenLine, title: "Cover Letter Writer", desc: "Paste a job description and get a ready letter.", href: "/ai-cover-letter", color: "text-emerald-500 bg-emerald-500/10" },
  { icon: ClipboardList, title: "Application Tracker", desc: "Track applied, interview, offer and rejected jobs.", href: "/tracker", color: "text-pink-500 bg-pink-500/10" },
];

const steps = [
  { n: "1", title: "Sign in", desc: "Create a free account in a few seconds." },
  { n: "2", title: "Tell us about you", desc: "Add your field, skills and experience once." },
  { n: "3", title: "Use the tools", desc: "Pick a tool and get results right away." },
];

const reasons = [
  { icon: IndianRupee, title: "Made for India", desc: "Built around problems freshers here face: fake offers, fees and bonds." },
  { icon: Languages, title: "Simple language", desc: "No jargon. Tech and non-tech users can both understand it." },
  { icon: Lock, title: "Free and private", desc: "No payment needed. We never sell your data." },
];

const faqs = [
  { q: "Is JobSathi really free?", a: "Yes. All tools are free to use." },
  { q: "Is AI advice always correct?", a: "No. Always double-check important things like offer letters before you sign." },
  { q: "Is my data safe?", a: "We only store what you save in the app. We never sell your data." },
  { q: "Who is it for?", a: "Freshers and early-career job seekers in India, tech or non-tech." },
];

export default function LandingPage() {
  return (
    <>
      <HeroSection />

      <section id="features" className="scroll-mt-20 px-4 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">Everything you need in one place</h2>
            <p className="mt-3 text-muted-foreground">Six simple tools for your job search.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, desc, href, color }) => (
              <Link
                key={title}
                href={href}
                className="group rounded-2xl border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mb-1 text-lg font-semibold">{title}</h3>
                <p className="text-sm text-muted-foreground">{desc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  Open <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/50 px-4 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">How it works</h2>
          <div className="grid gap-8 sm:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="space-y-3 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                  {s.n}
                </div>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">Why JobSathi</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {reasons.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl border bg-card p-6">
                <Icon className="mb-3 h-6 w-6 text-primary" />
                <h3 className="mb-1 font-semibold">{title}</h3>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/50 px-4 py-16 md:py-24">
        <div className="mx-auto max-w-2xl">
          <h2 className="mb-8 text-center text-3xl font-bold md:text-4xl">Common questions</h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-xl border bg-card p-4">
                <summary className="cursor-pointer font-medium">{f.q}</summary>
                <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:py-24">
        <div className="mx-auto max-w-3xl rounded-3xl bg-primary px-6 py-12 text-center text-primary-foreground">
          <h2 className="mb-3 text-3xl font-bold">Ready to start?</h2>
          <p className="mb-6 opacity-90">It is free. Sign in and try your first tool in a minute.</p>
          <Link href="/dashboard">
            <Button size="lg" variant="secondary">Open JobSathi</Button>
          </Link>
        </div>
      </section>
    </>
  );
}