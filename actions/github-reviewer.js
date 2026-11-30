"use server";

import { z } from "zod";
import { auth } from "@clerk/nextjs/server";
import { checkRateLimit } from "@/lib/rate-limit";

const schema = z.object({
  username: z
    .string()
    .trim()
    .regex(/^[a-zA-Z0-9][a-zA-Z0-9-]{0,38}$/, "Enter a valid GitHub username"),
});

async function gh(path) {
  const res = await fetch(`https://api.github.com${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      ...(process.env.GITHUB_TOKEN && {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      }),
    },
    next: { revalidate: 3600 }, // cache for 1 hour
  });
  if (res.status === 404) return null;
  if (res.status === 403 || res.status === 429) {
    throw new Error("GitHub limit reached. Please try again later.");
  }
  if (!res.ok) throw new Error("Could not reach GitHub.");
  return res.json();
}

export async function reviewGithub(input) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const parsed = schema.safeParse(input);
  if (!parsed.success) throw new Error(parsed.error.issues[0].message);
  const username = parsed.data.username;

 await checkRateLimit(`github:${userId}`, 8);

  const user = await gh(`/users/${username}`);
  if (!user) throw new Error("GitHub user not found");

  const repos = (await gh(`/users/${username}/repos?per_page=100&sort=pushed`)) || [];
  const own = repos.filter((r) => !r.fork);

  const top = [...own]
    .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at))
    .slice(0, 5);
  const readmes = await Promise.all(top.map((r) => gh(`/repos/${username}/${r.name}/readme`)));
  const withReadme = readmes.filter(Boolean).length;

  const withDesc = own.filter((r) => r.description).length;
  const withDemo = own.filter((r) => r.homepage).length;
  const ninetyDays = Date.now() - 90 * 24 * 60 * 60 * 1000;
  const recent = own.filter((r) => new Date(r.pushed_at).getTime() > ninetyDays).length;

  const breakdown = [
    {
      label: "Profile",
      max: 20,
      points: (user.bio ? 10 : 0) + (user.name ? 5 : 0) + (user.location || user.blog ? 5 : 0),
    },
    { label: "Projects", max: 20, points: Math.min(20, own.length * 4) },
    {
      label: "Descriptions",
      max: 15,
      points: own.length ? Math.round((withDesc / own.length) * 15) : 0,
    },
    {
      label: "README files",
      max: 20,
      points: top.length ? Math.round((withReadme / top.length) * 20) : 0,
    },
    { label: "Live demo links", max: 10, points: withDemo > 0 ? 10 : 0 },
    { label: "Recent activity", max: 15, points: Math.min(15, recent * 5) },
  ];

  const score = breakdown.reduce((s, b) => s + b.points, 0);
  const level = score >= 75 ? "Strong" : score >= 50 ? "Good start" : "Needs work";

  const tips = [];
  if (!user.bio) tips.push("Add a short bio that says what you build and what you are looking for.");
  if (!user.name) tips.push("Add your real name to your profile.");
  if (!user.location && !user.blog) tips.push("Add your city or a portfolio/LinkedIn link.");
  if (own.length < 5) tips.push("Build 5 or more real projects. Tutorial copies do not count.");
  if (own.length && withDesc < own.length) tips.push("Add a one-line description to every repository.");
  if (top.length && withReadme < top.length) tips.push("Add a README with screenshots and setup steps to your best projects.");
  if (!withDemo) tips.push("Deploy a project (Vercel or Render) and add the live link in the repo website field.");
  if (recent < 3) tips.push("Push code regularly. Recruiters check your activity in the last 3 months.");

  return {
    username,
    name: user.name || username,
    avatar: user.avatar_url,
    score,
    level,
    breakdown,
    tips: tips.slice(0, 6),
    stats: { repos: own.length, recent, withReadme, checkedReadmes: top.length },
  };
}