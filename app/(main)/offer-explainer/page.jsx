import OfferExplainerForm from "./_components/offer-explainer-form";

export default function OfferExplainerPage() {
  return (
    <div className="container mx-auto max-w-3xl space-y-6 py-6 px-4">
      <div>
        <h1 className="text-4xl font-bold gradient-title">Offer Letter Explainer</h1>
        <p className="text-muted-foreground">
          Paste your offer letter text and understand salary, notice period and bond in simple words.
        </p>
      </div>
      <OfferExplainerForm />
    </div>
  );
}