
import { useState } from "react";

const tabs = [
  { id: "summary", label: "Summary" },
  { id: "messages", label: "Messages" },
  { id: "ai-insights", label: "AI Insights" },
  { id: "tasks", label: "Tasks" },
  { id: "documents", label: "Documents"},
  { id: "notes", label: "Notes" },
  { id: "linked-cases", label: "Linked cases" },
  { id: "audit", label: "Audit" },
];

export default function CaseTabs({ onTabChange }) {
  const [activeTab, setActiveTab] = useState("summary");

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    onTabChange?.(tabId);
  };

  return (
    <div className="w-full overflow-x-auto border-b border-gray-200">
      <div className="flex min-w-max items-center gap-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`flex items-center gap-2 border-b-2 px-5 py-3 text-sm font-medium transition-colors
                ${
                  isActive
                    ? "border-blue-700 text-blue-700"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
