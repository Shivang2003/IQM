import { useQuery } from "@tanstack/react-query";
import { getMyTasks } from "../../../services/dashboard/dashboardService";
import RenderTable from "../../ui/RenderTable/RenderTable";

export default function MyTasks() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["dashboard","my-tasks"],
    queryFn: getMyTasks,
  });

  if (isLoading) {
    return <p className="text-sm text-gray-500">Loading tasks...</p>;
  }

  if (isError) {
    return <p className="text-sm text-red-500">Failed to load tasks.</p>;
  }

  return (
    <div className="w-full space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-800">My Tasks</h2>
        <p className="text-sm text-gray-500">
          Tasks assigned to you
        </p>
      </div>

      <RenderTable response={data} />
    </div>
  );
}