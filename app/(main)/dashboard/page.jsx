import Link from "next/link";
import { redirect } from "next/navigation";
import { getUserOnboardingStatus } from "@/actions/user";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const tools = [
  { href: "/resume", title: "Resume Builder", desc: "Build a clean resume and download it as PDF." },
  { href: "/ai-cover-letter", title: "Cover Letter", desc: "Write a cover letter for any job in seconds." },
  { href: "/scam-checker", title: "Job Scam Checker", desc: "Paste a job message and see the red flags." },
  { href: "/offer-explainer", title: "Offer Letter Explainer", desc: "Understand your offer in simple words." },
  { href: "/github-reviewer", title: "GitHub Profile Reviewer", desc: "See your GitHub like a recruiter does." },
  { href: "/tracker", title: "Application Tracker", desc: "Track every job you applied to." },
];

export default async function DashboardPage() {
  const { isOnboarded } = await getUserOnboardingStatus();
  if (!isOnboarded) redirect("/onboarding");

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {tools.map((t) => (
        <Link key={t.href} href={t.href}>
          <Card className="h-full transition hover:shadow-md">
            <CardHeader>
              <CardTitle>{t.title}</CardTitle>
              <CardDescription>{t.desc}</CardDescription>
            </CardHeader>
          </Card>
        </Link>
      ))}
    </div>
  );
}