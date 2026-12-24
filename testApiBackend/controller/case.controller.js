
const cases = require("../data/cases.json");

const getCases = (req, res) => {
  try {
    const {
      search = "",
      scope = "ALL_OPEN",
      filters = {},
      sort = {},
      pagination = {}
    } = req.body;

    let result = [...cases];

    // Search
    if (search.trim()) {
      const searchableFields = [
        "caseId",
        "mailbox",
        "status",
        "stage",
        "assignee",
        "contact",
        "description",
        "type"
      ];

      const term = search.toLowerCase();

      result = result.filter((item) =>
        searchableFields.some((field) =>
          String(item[field] || "").toLowerCase().includes(term)
        )
      );
    }

    // Scope
    if (scope === "ALL_OPEN") {
      result = result.filter((item) => item.status !== "Closed");
    } else if (scope === "CLOSED") {
      result = result.filter((item) => item.status === "Closed");
    }

    // Filters
    ["mailbox", "status", "stage", "priority", "assignee"].forEach(
      (field) => {
        const value = filters[field];

        if (value && value !== "Any") {
          result = result.filter((item) => item[field] === value);
        }
      }
    );

    // Created date filter
    if (filters.created && filters.created !== "Any") {
      const now = new Date();
      let startDate = null;

      if (filters.created === "Today") {
        startDate = new Date(now);
        startDate.setHours(0, 0, 0, 0);
      } else if (filters.created === "7d") {
        startDate = new Date(now);
        startDate.setDate(now.getDate() - 7);
      } else if (filters.created === "30d") {
        startDate = new Date(now);
        startDate.setDate(now.getDate() - 30);
      }

      if (startDate) {
        result = result.filter(
          (item) => new Date(item.createdAt) >= startDate
        );
      }
    }

    // Sorting
    const allowedSortFields = [
      "caseId",
      "mailbox",
      "status",
      "stage",
      "assignee",
      "contact",
      "description",
      "type",
      "priority",
      "aiConfidence",
      "slaStatus",
      "lastMessageAt",
      "createdAt"
    ];

    const sortField = allowedSortFields.includes(sort.field)
      ? sort.field
      : "lastMessageAt";

    const direction = sort.direction === "asc" ? 1 : -1;

    result.sort((a, b) => {
      const first = a[sortField];
      const second = b[sortField];

      if (first == null) return 1;
      if (second == null) return -1;

      if (
        ["aiConfidence"].includes(sortField)
      ) {
        return (Number(first) - Number(second)) * direction;
      }

      if (
        ["lastMessageAt", "createdAt"].includes(sortField)
      ) {
        return (
          (new Date(first).getTime() - new Date(second).getTime()) *
          direction
        );
      }

      return String(first).localeCompare(
        String(second),
        undefined,
        { numeric: true, sensitivity: "base" }
      ) * direction;
    });

    // Summary counts (based on complete dataset)
    const summary = {
      intake: cases.filter((c) => c.stage === "Intake").length,
      review1: cases.filter((c) => c.stage === "Review 1").length,
      review2: cases.filter((c) => c.stage === "Review 2").length,
      pending: cases.filter((c) => c.stage === "Pending").length,
      reopened: cases.filter((c) => c.stage === "Reopened").length,
      closed7d: cases.filter((c) =>
        c.status === "Closed" &&
        new Date(c.lastMessageAt) >=
          new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      ).length
    };

    // Pagination
    const page = Math.max(1, Number(pagination.page) || 1);
    const pageSize = Math.min(
      100,
      Math.max(1, Number(pagination.pageSize) || 20)
    );

    const totalRecords = result.length;
    const totalPages = Math.ceil(totalRecords / pageSize);

    const startIndex = (page - 1) * pageSize;

    const paginatedCases = result.slice(
      startIndex,
      startIndex + pageSize
    );

    // Response
    res.status(200).json({
      success: true,
      message: "Cases fetched successfully",
      data: {
        summary,
        totalRecords,
        totalPages,
        currentPage: page,
        pageSize,
        cases: paginatedCases
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch cases",
      error: error.message
    });
  }
};

module.exports = { getCases };
