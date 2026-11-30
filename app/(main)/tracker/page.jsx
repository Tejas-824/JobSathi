import { getApplications } from "@/actions/tracker";
import TrackerBoard from "./_components/tracker-board";

export default async function TrackerPage() {
  const applications = await getApplications();

  return (
    <div className="container mx-auto space-y-6 py-6 px-4">
      <div>
        <h1 className="text-4xl font-bold gradient-title">Application Tracker</h1>
        <p className="text-muted-foreground">
          Keep every job you applied to in one place and never lose track.
        </p>
      </div>
      <TrackerBoard applications={applications} />
    </div>
  );
}