"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import useFetch from "@/hooks/use-fetch";
import { reviewGithub } from "@/actions/github-reviewer";

export default function GithubReviewerForm() {
  const [username, setUsername] = useState("");
  const { loading, fn, data } = useFetch(reviewGithub);

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="flex flex-col gap-3 pt-6 sm:flex-row">
          <Input
            placeholder="Your GitHub username, e.g. octocat"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && username.trim() && fn({ username })}
          />
          <Button onClick={() => fn({ username })} disabled={loading || !username.trim()}>
            {loading ? (<><Loader2 className="h-4 w-4 animate-spin" /> Checking...</>) : "Review my GitHub"}
          </Button>
        </CardContent>
      </Card>

      {data && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={data.avatar} alt="" className="h-12 w-12 rounded-full" />
              <div>
                <p>{data.name}</p>
                <p className="text-sm font-normal text-muted-foreground">
                  Score {data.score}/100 · {data.level}
                </p>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              {data.breakdown.map((b) => (
                <div key={b.label}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>{b.label}</span>
                    <span className="text-muted-foreground">{b.points}/{b.max}</span>
                  </div>
                  <Progress value={(b.points / b.max) * 100} className="h-2" />
                </div>
              ))}
            </div>

            {data.tips.length > 0 ? (
              <div>
                <h3 className="mb-1 font-semibold">How to improve</h3>
                <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                  {data.tips.map((t, i) => <li key={i}>{t}</li>)}
                </ul>
              </div>
            ) : (
              <p className="text-sm">Great profile. Keep it active.</p>
            )}

            <p className="border-t pt-3 text-xs text-muted-foreground">
              Only public data is used. The score is a simple guide, not what every recruiter thinks.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}