"use client";

import { useState, useTransition } from "react";
import { Loader2, Trash2, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  addApplication,
  updateApplicationStatus,
  deleteApplication,
} from "@/actions/tracker";

const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];

export default function TrackerBoard({ applications }) {
  const [form, setForm] = useState({ company: "", role: "", link: "" });
  const [pending, startTransition] = useTransition();

  const run = (fn, successMsg) =>
    startTransition(async () => {
      try {
        await fn();
        if (successMsg) toast.success(successMsg);
      } catch (e) {
        toast.error(e.message || "Something went wrong");
      }
    });

  const onAdd = (e) => {
    e.preventDefault();
    run(async () => {
      await addApplication(form);
      setForm({ company: "", role: "", link: "" });
    }, "Application added");
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6">
          <form onSubmit={onAdd} className="grid gap-3 md:grid-cols-4">
            <Input
              placeholder="Company"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              maxLength={100}
              required
            />
            <Input
              placeholder="Role"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              maxLength={100}
              required
            />
            <Input
              placeholder="Job link (optional)"
              value={form.link}
              onChange={(e) => setForm({ ...form, link: e.target.value })}
              maxLength={500}
            />
            <Button type="submit" disabled={pending}>
              {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Add"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {applications.length === 0 && (
        <p className="text-center text-sm text-muted-foreground">
          No applications yet. Add your first one above.
        </p>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {STATUSES.map((status) => {
          const items = applications.filter((a) => a.status === status);
          return (
            <div key={status} className="space-y-3">
              <h2 className="font-semibold">
                {status} <span className="text-muted-foreground">({items.length})</span>
              </h2>
              {items.map((a) => (
                <Card key={a.id}>
                  <CardHeader className="p-4 pb-2">
                    <CardTitle className="text-base">{a.role}</CardTitle>
                    <p className="text-sm text-muted-foreground">{a.company}</p>
                  </CardHeader>
                  <CardContent className="space-y-2 p-4 pt-0">
                    <select
                      value={a.status}
                      disabled={pending}
                      onChange={(e) =>
                        run(() => updateApplicationStatus(a.id, e.target.value))
                      }
                      className="h-8 w-full rounded-md border bg-background px-2 text-sm"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    <div className="flex items-center justify-between">
                      {a.link ? (
                        <a
                          href={a.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-sm text-primary hover:underline"
                        >
                          Job link <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : (
                        <span />
                      )}
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        disabled={pending}
                        onClick={() => run(() => deleteApplication(a.id), "Deleted")}
                        aria-label="Delete application"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}