
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import {
  Check,
  Reply,
  Mail,
  MessageSquare,
  Upload,
  Flag,
  X,
  Zap,
  Sparkles,
} from "lucide-react";
import { getCaseById, getCaseStages } from "../../services/cases/caseService";
import CaseTabs from "../../components/ui/caseTabs/CaseTabs";
import Summary from "./tabs/Summary";
import Messages from "./tabs/Messages";
import AIInsights from "./tabs/AIInsights";
import Tasks from "./tabs/Tasks";
import Documents from "./tabs/Documents";
import Notes from "./tabs/Notes";
import LinkedCases from "./tabs/LinkedCases";
import Audit from "./tabs/Audit";

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(date).toLocaleString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "2-digit",
    hour: "numeric",
    minute: "2-digit",
  });
};

export default function CaseDetails() {
  const { caseId } = useParams();
  const [activeTab, setActiveTab] = useState("summary");

  const {
    data,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["case-details", caseId],
    queryFn: () => getCaseById(caseId),
    enabled: !!caseId,
  });

  // const {
  //   data: stagesData,
  //   isLoading: stagesLoading,
  //   isError: stagesError,
  // } = useQuery({
  //   queryKey: ["case-stages", caseId],
  //   queryFn: () => getCaseStages(caseId),
  //   enabled: !!caseId,
  // });

  if (isLoading) {
    return <p className="p-6 text-gray-500">Loading case details...</p>;
  }

  if (isError || !data) {
    return <p className="p-6 text-red-500">Failed to load case details.</p>;
  }

  const statusColors = {
    Reopened: "bg-red-50 text-red-700",
    Open: "bg-blue-50 text-blue-700",
    "In Progress": "bg-blue-50 text-blue-700",
    Pending: "bg-yellow-50 text-yellow-700",
    Closed: "bg-green-50 text-green-700",
  };

  const priorityColors = {
    Critical: "bg-red-50 text-red-700",
    High: "bg-orange-50 text-orange-700",
    Medium: "bg-yellow-50 text-yellow-700",
    Low: "bg-green-50 text-green-700",
  };

  const completedCount = data.workflow.filter(
    (item) => item.status === "completed"
  ).length;

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-5">

      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm">
        <Link
          to="/cases"
          className="font-medium text-blue-700 hover:underline"
        >
          Cases
        </Link>
        <span className="text-gray-400">›</span>
        <span className="text-gray-500">{data.caseId}</span>
      </div>

      {/* Case Header */}
      <div className="space-y-3">

        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold text-gray-900">
            {data.caseId}
          </h1>

          <span className={`rounded-md px-3 py-1 text-sm font-semibold ${
            statusColors[data.status] || "bg-gray-100 text-gray-700"
          }`}>
            {data.status}
          </span>

          <span className={`rounded-md px-3 py-1 text-sm font-semibold ${
            priorityColors[data.priority] || "bg-gray-100 text-gray-700"
          }`}>
            <span className="mr-1">●</span>
            {data.priority}
          </span>

          <span className="rounded-md bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
            {data.mailbox}
          </span>

          <span className="rounded-md bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700">
            {data.type}
          </span>

          <span className="flex items-center gap-1 rounded-md bg-purple-50 px-3 py-1 text-sm font-semibold text-purple-700">
            <Sparkles size={14} />
            {data.aiConfidence}%
          </span>

          <span className="flex items-center gap-1 text-sm font-medium text-green-700">
            <span className="h-2.5 w-2.5 rounded-full bg-green-600" />
            {data.slaStatus}
          </span>
        </div>

        <h2 className="text-xl font-semibold text-gray-800">
          {data.subject}
        </h2>

        <p className="text-sm text-gray-500">
          From <strong className="text-gray-700">{data.sender.name}</strong>
          {" "}&lt;{data.sender.email}&gt;
          {" "}· {data.sender.organization}
          {" "}· created {formatDate(data.createdAt)}
          {" "}· source {data.source}
        </p>
      </div>

      {/* Action Toolbar */}
      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
        <div className="flex min-w-max items-center gap-2 p-3">

          <div className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-3 text-sm font-medium text-gray-700">
            <MessageSquare size={18} />
            Add note
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-3 text-sm font-medium text-gray-700">
            <Upload size={18} />
            Upload
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-3 text-sm font-medium text-gray-700">
            <Flag size={18} />
            Follow-up flag
          </div>

          <div className="flex-1" />

          <div className="flex items-center gap-2 rounded-lg border border-red-200 px-4 py-3 text-sm font-medium text-red-600">
            <X size={18} />
            Close case
          </div>

        </div>
      </div>

      {/* Workflow Tracker */}
      <div className="rounded-xl border border-gray-200 bg-white px-6 py-7">

        <div className="flex items-start">
          {data.workflow.map((item, index) => {
            const completed = item.status === "completed";
            const isLast = index === data.workflow.length - 1;

            return (
              <div
                key={item.stage}
                className="relative flex flex-1 flex-col items-center text-center"
              >
                {/* Connector */}
                {!isLast && (
                  <div
                    className={`absolute left-1/2 top-5 h-1 w-full ${
                      completed && data.workflow[index + 1]?.status === "completed"
                        ? "bg-green-600"
                        : "bg-gray-300"
                    }`}
                  />
                )}

                {/* Stage Circle */}
                <div
                  className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 ${
                    completed
                      ? "border-green-600 bg-green-600 text-white"
                      : "border-gray-300 bg-white text-gray-500"
                  }`}
                >
                  {completed ? <Check size={20} /> : index + 1}
                </div>

                {/* Stage Details */}
                <div className="mt-3 space-y-1">
                  <p className="font-semibold text-gray-800">
                    {item.stage}
                  </p>

                  <p className="text-sm text-gray-500">
                    {item.actor || "—"}
                  </p>

                  <p className="text-sm text-gray-500">
                    {formatDate(item.timestamp)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
      <div className="mt-5">
  <h2 className="mb-3 text-base font-semibold text-gray-800">
    Stages
  </h2>
  
  <CaseTabs onTabChange={setActiveTab} />

  <div className="mt-5">
    {activeTab === "summary" && <Summary caseId={caseId} />}
    {activeTab === "messages" && <Messages caseId={caseId} />}
    {activeTab === "ai-insights" && <AIInsights caseId={caseId} />}
    {activeTab === "tasks" && <Tasks caseId={caseId} />}
    {activeTab === "documents" && <Documents caseId={caseId} />}
    {activeTab === "notes" && <Notes caseId={caseId} />}
    {activeTab === "linked-cases" && <LinkedCases caseId={caseId} />}
    {activeTab === "audit" && <Audit caseId={caseId} />}
  </div>


  {/* {stagesLoading ? (
    <p className="text-sm text-gray-500">Loading stages...</p>
  ) : stagesError ? (
    <p className="text-sm text-red-500">Failed to load stages.</p>
  ) : (
    <RenderTable response={stagesData} />
  )} */}
</div>

    </div>
  );
}
