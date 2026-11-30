import ScamCheckerForm from "./_components/scam-checker-form";

export default function ScamCheckerPage() {
  return (
    <div className="container mx-auto max-w-3xl space-y-6 py-6 px-4">
      <div>
        <h1 className="text-4xl font-bold gradient-title">Job Scam Checker</h1>
        <p className="text-muted-foreground">
          Got a job message on WhatsApp, Telegram or email? Paste it here and see the red flags.
        </p>
      </div>
      <ScamCheckerForm />
    </div>
  );
}