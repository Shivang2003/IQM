
import { useQuery } from "@tanstack/react-query";
import { getDashboard } from "../../services/dashboard/dashboardService";
import StatCard from "../../components/ui/statCard/StatCard";
import MyMailboxes from "../../components/layout/myMailBoxes/MyMailboxes";
import MyTasks from "../../components/layout/myTasks/MyTasks";

import {
  ListTodo,
  UserCheck,
  Clock,
  AlertTriangle
} from "lucide-react";

const iconMap = {
  "list-todo": ListTodo,
  "user-check": UserCheck,
  "clock": Clock,
  "alert-triangle": AlertTriangle
};

export default function Dashboard() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["dashboard"],
    queryFn: getDashboard
  });

  if (isLoading) return <p>Loading dashboard...</p>;
  if (isError) return <p>Failed to load dashboard.</p>;

  return (
    <div className="w-full space-y-6">

      <div>
        <h1 className="text-2xl font-semibold text-gray-800">
          Dashboard
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        {data.cards.map((card) => {
          const Icon = iconMap[card.icon] || ListTodo;

          return (
            <StatCard
              key={card.id}
              card={card}
              Icon={Icon}
            />
          );
        })}

      </div>
       <MyMailboxes />
       <MyTasks />
    </div>
  );
}
