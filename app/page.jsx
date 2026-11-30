import Link from "next/link";
import { FileText, PenLine, ShieldAlert, ScrollText, GitBranch, ClipboardList } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import HeroSection from "@/components/hero";

const features = [
  { icon: FileText, title: "Resume Builder", desc: "Fill a simple form and download a clean PDF resume.", soon: false },
  { icon: PenLine, title: "Cover Letter", desc: "Paste a job description and get a ready letter.", soon: false },
  { icon: ShieldAlert, title: "Job Scam Checker", desc: "Paste a job message and see the red flags.", soon: true },
  { icon: ScrollText, title: "Offer Letter Explainer", desc: "Understand CTC, in-hand salary and bond in simple words.", soon: false },
  { icon: GitBranch, title: "GitHub Profile Reviewer", desc: "Get a recruiter-view score for your GitHub.", soon: false },
  { icon: ClipboardList, title: "Application Tracker", desc: "Track applied, interview, offer and rejected jobs in one place.", soon: false },
];

const steps = [
  { n: "1", title: "Sign in", desc: "Create a free account in a few seconds." },
  { n: "2", title: "Tell us about you", desc: "Add your field, skills and experience." },
  { n: "3", title: "Use the tools", desc: "Pick a tool and get results right away." },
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

      <section id="features" className="px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-10 text-center text-3xl font-bold">Everything in one place</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {features.map(({ icon: Icon, title, desc, soon }) => (
              <Card key={title}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Icon className="h-6 w-6 text-primary" />
                    <CardTitle className="text-lg">{title}</CardTitle>
                    {soon && (
                      <span className="rounded-full bg-muted px-2 py-0.5 text-xs">Coming soon</span>
                    )}
                  </div>
                  <CardDescription>{desc}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/50 px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-10 text-center text-3xl font-bold">How it works</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="text-center space-y-2">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                  {s.n}
                </div>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="mx-auto max-w-2xl">
          <h2 className="mb-8 text-center text-3xl font-bold">Common questions</h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="rounded-lg border p-4">
                <summary className="cursor-pointer font-medium">{f.q}</summary>
                <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 text-center">
        <h2 className="mb-4 text-3xl font-bold">Ready to start?</h2>
        <Link href="/dashboard">
          <Button size="lg">Open JobSathi</Button>
        </Link>
      </section>
    </>
  );
}