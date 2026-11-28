import Link from "next/link";
import MeetingCard from "@/Components/MeetingCard";
import { Pagination } from "@/Components/Pagination";
import { MeetingSearch } from "@/Components/MeetingSearch";
import { getMeetings, getMeetingsTotalPages } from "@/lib/meetings-db";
import { UserGreeting } from "@/Components/User-greetings";

export default async function DashboardMeetingsPage(props: {
  searchParams?: Promise<{ query?: string; page?: string }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query ?? "";
  const currentPage = Number(searchParams?.page) || 1;

  const [meetings, totalPages] = await Promise.all([
    getMeetings(query, currentPage),
    getMeetingsTotalPages(query),
  ]);

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Meetings Dashboard</h1>
        <Link
          href="/dashboard/meetings/create"
          className="inline-flex rounded-lg bg-green-700 px-4 py-2 font-semibold text-white hover:bg-green-800"
        >
          Create Meeting
        </Link>
      </div>
      <UserGreeting />
      <MeetingSearch />
      {meetings.map((meeting) => (
        <MeetingCard
          key={meeting.id}
          meeting={meeting}
          showManagementActions
        />
      ))}
      <Pagination totalPages={totalPages} />
    </main>
  );
}
