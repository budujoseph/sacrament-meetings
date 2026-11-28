import MeetingForm from "@/app/(admin)/meetings/create/sacrament-meeting-form";
import { createMeeting } from "@/app/lib/actions";
import { UserGreeting } from "@/Components/User-greetings";

export default function DashboardCreateMeetingPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6">
      <UserGreeting />
      <h1 className="text-2xl font-bold">Create Meeting</h1>
      <MeetingForm action={createMeeting} />
    </main>
  );
}
