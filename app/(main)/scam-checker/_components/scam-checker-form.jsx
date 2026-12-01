"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import useFetch from "@/hooks/use-fetch";
import { checkJobScam } from "@/actions/scam-checker";

const colors = {
  Low: "bg-green-100 text-green-800",
  Medium: "bg-yellow-100 text-yellow-800",
  High: "bg-red-100 text-red-800",
};

function List({ title, items }) {
  if (!items?.length) return null;
  return (
    <div>
      <h3 className="mb-1 font-semibold">{title}</h3>
      <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
        {items.map((i, idx) => <li key={idx}>{i}</li>)}
      </ul>
    </div>
  );
}

export default function ScamCheckerForm() {
  const [message, setMessage] = useState("");
  const { loading, fn, data } = useFetch(checkJobScam);
  const length = message.trim().length;

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="space-y-4 pt-6">
          <Textarea
            className="h-40"
            maxLength={3000}
            placeholder="Paste the job message or email here. Remove your phone number or other private details first."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              {length < 30
                ? `Add at least ${30 - length} more characters`
                : `${message.length}/3000`}
            </span>
            <Button onClick={() => fn({ message })} disabled={loading || length < 30}>
              {loading ? (<><Loader2 className="h-4 w-4 animate-spin" /> Checking...</>) : "Check this message"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {data && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Scam risk: {data.score}/100</span>
              <span className={`rounded-full px-3 py-1 text-sm ${colors[data.riskLevel]}`}>
                {data.riskLevel}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>{data.summary}</p>
            <List title="Red flags" items={data.redFlags} />
            <List title="Good signs" items={data.greenFlags} />
            <List title="What to do next" items={data.nextSteps} />
            <p className="border-t pt-3 text-xs text-muted-foreground">
              This is an AI guess, not a final verdict. Never pay money for a job, and verify the company on its official website.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}