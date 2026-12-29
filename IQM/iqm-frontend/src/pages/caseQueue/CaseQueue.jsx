import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getAllCases, getCaseAssignees } from "../../services/cases/caseService";
import RenderTable from "../../components/ui/dataTable/RenderTable";
import FilterBar from "../../components/ui/caseFilters/FilterBar";
import { useNavigate } from "react-router-dom";

const initialFilters = {
  mailbox: "Any",
  status: "Any",
  stage: "Any",
  priority: "Any",
  assignee: "Any",
  created: "Any",
};

export default function Cases() {
  const navigate = useNavigate();
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 20,
  });

  // Editable filter state
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(initialFilters);

  // Applied filter state
  const [appliedSearch, setAppliedSearch] = useState("");
  const [appliedFilters, setAppliedFilters] = useState(initialFilters);

  const { data: assignees = [] } = useQuery({
    queryKey: ["case-assignees"],
    queryFn: getCaseAssignees,
  });

  const caseFilters = [
    {
      key: "mailbox",
      label: "Mailbox",
      options: [
        { label: "All Mailboxes", value: "Any" },
        { label: "DDQ", value: "DDQ" },
        { label: "ACE", value: "ACE" },
        { label: "Fund Stats", value: "Fund Stats" },
      ],
    },
    {
      key: "status",
      label: "Status",
      options: [
        { label: "All Statuses", value: "Any" },
        { label: "New", value: "New" },
        { label: "Open", value: "Open" },
        { label: "In Progress", value: "In Progress" },
        { label: "Pending Response", value: "Pending Response" },
        { label: "Reopened", value: "Reopened" },
        { label: "Closed", value: "Closed" },
      ],
    },
    {
      key: "stage",
      label: "Stage",
      options: [
        { label: "All Stages", value: "Any" },
        { label: "Intake", value: "Intake" },
        { label: "Review 1", value: "Review 1" },
        { label: "Review 2", value: "Review 2" },
        { label: "Pending", value: "Pending" },
        { label: "Reopened", value: "Reopened" },
        { label: "Closed", value: "Closed" },
      ],
    },
    {
      key: "priority",
      label: "Priority",
      options: [
        { label: "All Priorities", value: "Any" },
        { label: "Critical", value: "Critical" },
        { label: "High", value: "High" },
        { label: "Medium", value: "Medium" },
        { label: "Low", value: "Low" },
      ],
    },
    {
      key: "assignee",
      label: "Assignee",
      options: assignees,
    },
    {
      key: "created",
      label: "Created",
      options: [
        { label: "Any Time", value: "Any" },
        { label: "Today", value: "Today" },
        { label: "Last 7 Days", value: "7d" },
        { label: "Last 30 Days", value: "30d" },
      ],
    },
  ];

  const handleSearchChange = (value) => {
    setSearch(value);
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleApplyFilters = () => {
    setAppliedSearch(search);
    setAppliedFilters({ ...filters });

    setPagination((prev) => ({
      ...prev,
      page: 1,
    }));
  };

  const handleAdvancedApply = (newFilters) => {
      setFilters(newFilters);
      setAppliedFilters({ ...newFilters });

      setPagination((prev) => ({
        ...prev,
        page: 1,
      }));
    };

  const payload = {
    search: appliedSearch,
    scope: "ALL_OPEN",
    filters: appliedFilters,
    sort: {
      field: "lastMessageAt",
      direction: "desc",
    },
    pagination,
  };

  const {
    data,
    isLoading,
    isError,
    isFetching,
  } = useQuery({
    queryKey: ["cases", payload],
    queryFn: () => getAllCases({ payload }),
    placeholderData: (previousData) => previousData,
  });

  if (isLoading) {
    return <p className="text-sm text-gray-500">Loading cases...</p>;
  }

  if (isError) {
    return (
      <p className="text-sm text-red-500">
        Failed to load cases.
      </p>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-gray-800">
          Cases
        </h2>
        <p className="text-sm text-gray-500">
          Manage and track all your cases.
        </p>
      </div>

      <FilterBar
        search={search}
        onSearchChange={handleSearchChange}
        filters={caseFilters}
        values={filters}
        onFilterChange={handleFilterChange}
        onApply={handleApplyFilters}
        onApplyAdvanced={handleAdvancedApply}
      />

      <div className={isFetching ? "opacity-60" : ""}>
        <RenderTable
          response={data}
          pagination={data.pagination}
          onPageChange={(page) =>
            setPagination((prev) => ({
              ...prev,
              page,
            }))
          }
          onPageSizeChange={(pageSize) =>
            setPagination({
              page: 1,
              pageSize,
            })
          }
          onRowClick={(row) => navigate(`/cases/${row.caseId}`)}
        />
      </div>
    </div>
  );
}
