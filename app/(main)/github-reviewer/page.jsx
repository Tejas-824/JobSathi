import GithubReviewerForm from "./_components/github-reviewer-form";

export default function GithubReviewerPage() {
  return (
    <div className="container mx-auto max-w-3xl space-y-6 py-6 px-4">
      <div>
        <h1 className="text-4xl font-bold gradient-title">GitHub Profile Reviewer</h1>
        <p className="text-muted-foreground">
          See your GitHub the way a recruiter sees it, with a score and simple fixes.
        </p>
      </div>
      <GithubReviewerForm />
    </div>
  );
}