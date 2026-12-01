"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import useFetch from "@/hooks/use-fetch";
import { explainOffer } from "@/actions/offer-explainer";

function Row({ label, value }) {
  return (
    <div className="flex flex-col gap-1 border-b py-2 sm:flex-row sm:gap-4">
      <span className="w-48 shrink-0 text-sm font-medium">{label}</span>
      <span className="text-sm text-muted-foreground">{value}</span>
    </div>
  );
}

export default function OfferExplainerForm() {
  const [text, setText] = useState("");
  const { loading, fn, data } = useFetch(explainOffer);

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="space-y-4 pt-6">
          <Textarea
            className="h-56"
            maxLength={8000}
            placeholder="Paste the offer letter text here. Remove your name, phone, address, Aadhaar or PAN first."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
  {text.trim().length < 100
    ? `Add at least ${100 - text.trim().length} more characters`
    : `${text.length}/8000`}
</span>
            <Button onClick={() => fn({ text })} disabled={loading || text.trim().length < 100}>
              {loading ? (<><Loader2 className="h-4 w-4 animate-spin" /> Reading...</>) : "Explain my offer"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {data && (
        <Card>
          <CardHeader>
            <CardTitle>In simple words</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <p>{data.simpleSummary}</p>

            <div>
              <Row label="Role" value={data.role} />
              <Row label="Company" value={data.company} />
              <Row label="Salary / Stipend" value={data.salary} />
              <Row label="Fixed vs variable" value={data.fixedVsVariable} />
              <Row label="Joining date" value={data.joiningDate} />
              <Row label="Probation" value={data.probation} />
              <Row label="Notice period" value={data.noticePeriod} />
              <Row label="Bond / service agreement" value={data.bondOrServiceAgreement} />
            </div>

            {data.riskyClauses.length > 0 && (
              <div>
                <h3 className="mb-2 font-semibold">Clauses to be careful about</h3>
                <ul className="space-y-2">
                  {data.riskyClauses.map((c, i) => (
                    <li key={i} className="rounded-md border-l-4 border-yellow-500 bg-yellow-50 p-3 text-sm text-gray-800">
                      <p className="font-medium">{c.clause}</p>
                      <p>{c.why}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {data.questionsToAsk.length > 0 && (
              <div>
                <h3 className="mb-1 font-semibold">Questions to ask HR</h3>
                <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                  {data.questionsToAsk.map((q, i) => <li key={i}>{q}</li>)}
                </ul>
              </div>
            )}

            <p className="border-t pt-3 text-xs text-muted-foreground">
              This is an AI explanation, not legal advice. Check the original letter and ask HR or a trusted person before you sign.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}