import { useQuery } from "@tanstack/react-query";
import { getMyMailboxes } from "../../../services/dashboard/dashboardService";

export default function MyMailboxes() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["dashboard", "mailboxes"],
    queryFn: getMyMailboxes,
  });

  if (isLoading) {
    return <div className="bg-white rounded-xl border p-5">Loading mailboxes...</div>;
  }

  if (isError) {
    return <div className="bg-white rounded-xl border p-5 text-red-500">Failed to load mailboxes.</div>;
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <h2 className="font-semibold text-gray-800">My Mailboxes</h2>
      </div>

      {data.mailboxes.map((mailbox) => (
        <div
          key={mailbox.id}
          className="p-4 border-b last:border-b-0 border-gray-100"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-sm font-medium text-blue-800">
              {mailbox.name}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <p className="text-xl font-semibold">{mailbox.open}</p>
              <p className="text-xs text-gray-500">Open</p>
            </div>

            <div>
              <p className="text-xl font-semibold">{mailbox.new24h}</p>
              <p className="text-xs text-gray-500">New 24h</p>
            </div>

            <div>
              <p className="text-xl font-semibold">{mailbox.unassigned}</p>
              <p className="text-xs text-gray-500">Unassigned</p>
            </div>

            <div>
              <p className="text-xl font-semibold text-red-600">
                {mailbox.breached}
              </p>
              <p className="text-xs text-red-500">Breached</p>
            </div>
          </div>

          <p className="text-xs text-gray-500 mt-3">
            {mailbox.email} · Synced{" "}
            {new Date(mailbox.lastSynced).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}