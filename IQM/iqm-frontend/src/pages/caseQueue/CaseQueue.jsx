
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getAllCases } from "../../services/cases/caseService";
import RenderTable from "../../components/ui/dataTable/RenderTable";
import FilterBar from "../../components/ui/filters/FilterBar";

export default function Cases() {
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 20,
  });
  const [search, setSearch] = useState("");

  const [filters, setFilters] = useState({
    mailbox: "Any",
    status: "Any",
    stage: "Any",
    priority: "Any",
    assignee: "Any",
    created: "Any",
  });

  const initialFilters = {
    mailbox: "Any",
    status: "Any",
    stage: "Any",
    priority: "Any",
    assignee: "Any",
    created: "Any",
  };

  const [appliedSearch, setAppliedSearch] = useState("");
  const [appliedFilters, setAppliedFilters] = useState(initialFilters);

  const handleApplyFilters = () => {
    setAppliedSearch(search);
    setAppliedFilters(filters);
    setPagination((prev) => ({
      ...prev,
      page: 1,
    }));
  };

const handleFilterChange = (key, value) => {
  setFilters((prev) => ({
    ...prev,
    [key]: value,
  }));

  setPagination((prev) => ({
    ...prev,
    page: 1,
  }));
 };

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
  ];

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

  const { data, isLoading, isError } = useQuery({
    queryKey: ["cases", payload],
    queryFn: () => getAllCases({ payload }),
  });

  const handleSearchChange = (value) => {
  setSearch(value);
  setPagination((prev) => ({ ...prev, page: 1 }));
  };

  if (isLoading) return <p>Loading cases...</p>;
  if (isError) return <p className="text-red-500">Failed to load cases.</p>;

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Cases</h2>
      <FilterBar
        search={search}
        onSearchChange={setSearch}
        filters={caseFilters}
        values={filters}
        onFilterChange={handleFilterChange}
        onApply={handleApplyFilters}
      />

      <RenderTable
        response={data}
        pagination={data.pagination}
        onPageChange={(page) =>
          setPagination((prev) => ({ ...prev, page }))
        }
        onPageSizeChange={(pageSize) =>
          setPagination({ page: 1, pageSize })
        }
      />
    </div>
  );
}
