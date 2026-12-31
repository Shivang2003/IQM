
const cases = require("../data/cases.json");

const getPillColor = (value) => {
  const colors = {
    Critical: "red",
    High: "red",
    Medium: "yellow",
    Low: "green",
    Closed: "green",
    Open: "blue",
    New: "blue",
    "In Progress": "blue",
    Pending: "yellow",
    Reopened: "red",
    Breached: "red",
    AtRisk: "yellow",
    OnTrack: "green",
  };

  return colors[value] || "gray";
};

const formatCaseRow = (item) => ({
  "Case": {
    type: "link",
    subType: "navigation",
    align: "left",
    value: item.caseId,
    sortValue: item.caseId,
    id: item.caseId,
  },

  "Mailbox": {
    type: "text",
    subType: "default",
    align: "left",
    value: item.mailbox,
    sortValue: item.mailbox,
  },

  "Status": {
    type: "crud",
    subType: {
      type: "pill",
      color: getPillColor(item.status),
    },
    align: "center",
    value: item.status,
    sortValue: item.status,
  },

  "Stage": {
    type: "text",
    subType: "default",
    align: "left",
    value: item.stage,
    sortValue: item.stage,
  },

  "Assignee": {
    type: "text",
    subType: "default",
    align: "left",
    value: item.assignee,
    sortValue: item.assignee,
  },

  "Contact": {
    type: "text",
    subType: "default",
    align: "left",
    value: item.contact,
    sortValue: item.contact,
  },

  "Description": {
    type: "text",
    subType: "default",
    align: "left",
    value: item.description,
    sortValue: item.description,
  },

  "Type": {
    type: "text",
    subType: "default",
    align: "left",
    value: item.type,
    sortValue: item.type,
  },

  "Priority": {
    type: "crud",
    subType: {
      type: "pill",
      color: getPillColor(item.priority),
    },
    align: "center",
    value: item.priority?.toUpperCase(),
    sortValue: item.priority,
  },

  "AI Confidence": {
    type: "text",
    subType: "default",
    align: "left",
    value: `${item.aiConfidence}%`,
    sortValue: item.aiConfidence,
  },

  "SLA": {
    type: "crud",
    subType: {
      type: "pill",
      color: getPillColor(item.slaStatus),
    },
    align: "center",
    value: item.slaStatus,
    sortValue: item.slaStatus,
  },

  "Last Message": {
    type: "text",
    subType: "date",
    align: "left",
    value: new Date(item.lastMessageAt).toLocaleString("en-IN"),
    sortValue: item.lastMessageAt,
  },

  caseId: item.caseId,
});

const getCases = (req, res) => {
  try {
    const {
      search = "",
      scope = "ALL_OPEN",
      filters = {},
      sort = {},
      pagination = {},
    } = req.body || {};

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
        "type",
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
      "createdAt",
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

      if (sortField === "aiConfidence") {
        return (Number(first) - Number(second)) * direction;
      }

      if (["lastMessageAt", "createdAt"].includes(sortField)) {
        return (
          (new Date(first).getTime() - new Date(second).getTime()) *
          direction
        );
      }

      return (
        String(first).localeCompare(String(second), undefined, {
          numeric: true,
          sensitivity: "base",
        }) * direction
      );
    });

    // Summary counts
    const summary = {
      intake: cases.filter((c) => c.stage === "Intake").length,
      review1: cases.filter((c) => c.stage === "Review 1").length,
      review2: cases.filter((c) => c.stage === "Review 2").length,
      pending: cases.filter((c) => c.stage === "Pending").length,
      reopened: cases.filter((c) => c.stage === "Reopened").length,
      closed7d: cases.filter(
        (c) =>
          c.status === "Closed" &&
          new Date(c.lastMessageAt) >=
            new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      ).length,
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

    // Table configuration
    const headers = [
      "Case",
      "Mailbox",
      "Status",
      "Stage",
      "Assignee",
      "Contact",
      "Description",
      "Type",
      "Priority",
      "AI Confidence",
      "SLA",
      "Last Message",
    ];

    // Format rows for RenderTable
    const tableData = paginatedCases.map(formatCaseRow);

    // Response
    res.status(200).json({
      data: {
        type: "crud",
        subType: "table",
        headers,
        subheaders: Array(headers.length).fill(null),
        data: tableData,
        summary,
        pagination: {
          totalRecords,
          totalPages,
          currentPage: page,
          pageSize,
        },
      },
      message: "Cases fetched successfully",
      operation: "Success",
    });

  } catch (error) {
    console.error("GET CASES ERROR:", error);

    res.status(500).json({
      message: "Failed to fetch cases",
      operation: "Error",
      error: error.message,
    });
  }
};

const getAssignees = (req, res) => {
  try {
    const assignees = [
      {
        label: "All Assignees",
        value: "Any",
      },
      {
        label: "Unassigned",
        value: "Unassigned",
      },
      ...[
        ...new Set(
          cases
            .map((item) => item.assignee)
            .filter(
              (assignee) =>
                assignee &&
                assignee !== "Unassigned"
            )
        ),
      ]
        .sort((a, b) => a.localeCompare(b))
        .map((assignee) => ({
          label: assignee,
          value: assignee,
        })),
    ];

    res.status(200).json({
      data: assignees,
      message: "Assignees fetched successfully",
      operation: "Success",
    });
  } catch (error) {
    console.error("GET ASSIGNEES ERROR:", error);

    res.status(500).json({
      message: "Failed to fetch assignees",
      operation: "Error",
      error: error.message,
    });
  }
};

const getCaseById = (req, res) => {
  try {
    const { caseId } = req.params;

    const caseDetails = {
      caseId: "29760998",
      status: "Reopened",
      priority: "Medium",
      mailbox: "DDQ",
      type: "RFP",
      aiConfidence: 88,
      slaStatus: "On track",
      subject: "RFP – Global Aggregate mandate (request for proposal)",
      sender: {
        name: "Ana Costa",
        email: "ana.costa@lusitania-ins.pt",
        organization: "Lusitania Insurance",
      },
      createdAt: "2026-12-27T11:24:00Z",
      source: "Email",
      workflow: [
        {
          stage: "Created",
          status: "completed",
          actor: "Email Listener",
          timestamp: "2026-12-27T11:24:00Z",
        },
        {
          stage: "Intake",
          status: "completed",
          actor: "Oliver Grant",
          timestamp: "2026-12-27T12:24:00Z",
        },
        {
          stage: "Review 1",
          status: "completed",
          actor: "Oliver Grant",
          timestamp: "2026-12-27T14:55:00Z",
        },
        {
          stage: "Review 2",
          status: "upcoming",
          actor: null,
          timestamp: null,
        },
        {
          stage: "Closure",
          status: "upcoming",
          actor: null,
          timestamp: null,
        },
      ],
    };

    if (caseId !== caseDetails.caseId) {
      return res.status(404).json({
        success: false,
        message: "Case not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Case details fetched successfully",
      data: caseDetails,
    });
  } catch (error) {
    console.error("GET CASE DETAILS ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch case details",
    });
  }
};


const getCaseStages = (req, res) => {
  try {
    const { caseId } = req.params;

    if (caseId !== "29760998") {
      return res.status(404).json({
        success: false,
        message: "Case not found",
      });
    }

    const headers = [
      "Stage",
      "Assignee",
      "Due / Completed",
      "Comments",
      "Status",
    ];

    const stages = [
      {
        stage: "Intake",
        assignee: "Arpit Bohra",
        dueCompleted: "2026-12-29T11:45:00Z",
        comments: "Case closed",
        status: "Done",
      },
      {
        stage: "Review 1",
        assignee: "Arpit Bohra",
        dueCompleted: "2026-12-29T11:45:00Z",
        comments: "Case closed",
        status: "Done",
      },
      {
        stage: "Review 1",
        assignee: "Arpit Bohra",
        dueCompleted: "2026-12-29T11:45:00Z",
        comments: "Case closed",
        status: "Done",
      },
      {
        stage: "Review 1",
        assignee: "Arpit Bohra",
        dueCompleted: "2026-12-29T11:45:00Z",
        comments: "Case closed",
        status: "Done",
      },
      {
        stage: "Reply received",
        assignee: "Arpit Bohra",
        dueCompleted: null,
        comments: "—",
        status: "Pending",
        dueLabel: "due in 2h",
      },
    ];

    const tableData = stages.map((item) => ({
      Stage: {
        type: "text",
        subType: "default",
        align: "left",
        value: item.stage,
        sortValue: item.stage,
      },

      Assignee: {
        type: "text",
        subType: "default",
        align: "left",
        value: item.assignee,
        sortValue: item.assignee,
      },

      "Due / Completed": {
        type: "text",
        subType: "date",
        align: "left",
        value: item.dueLabel ||
          new Date(item.dueCompleted).toLocaleString("en-US", {
            month: "2-digit",
            day: "2-digit",
            year: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
          }),
        sortValue: item.dueCompleted || "",
      },

      Comments: {
        type: "text",
        subType: "default",
        align: "left",
        value: item.comments,
        sortValue: item.comments,
      },

      Status: {
        type: "crud",
        subType: {
          type: "pill",
          color: item.status === "Done" ? "green" : "yellow",
        },
        align: "left",
        value: item.status,
        sortValue: item.status,
      },
    }));

    return res.status(200).json({
      success: true,
      message: "Case stages fetched successfully",
      data: {
        type: "crud",
        subType: "table",
        headers,
        subheaders: Array(headers.length).fill(null),
        data: tableData,
      },
    });

  } catch (error) {
    console.error("GET CASE STAGES ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch case stages",
    });
  }
};

const getCaseMessages = (req, res) => {
  const { caseId } = req.params;

  if (caseId !== "29760998") {
    return res.status(404).json({
      success: false,
      message: "Case thread not found",
    });
  }

  const thread = {
  caseId: "29760998",
  threadId: "THREAD-29760998",
  subject: "Ad hoc DDQ questions – Q4 manager review",
  participants: [
    {
      name: "Ops Desk",
      email: "ops@custodybank.example",
    },
    {
      name: "Tomás Rivera",
      email: "ddq@firm.com",
    },
  ],
  messages: [
    {
      messageId: "MSG-002",
      direction: "OUTGOING",
      from: {
        name: "Tomás Rivera",
        email: "ddq@firm.com",
      },
      to: [
        {
          name: "Ops Desk",
          email: "ops@custodybank.example",
        },
      ],
      cc: [],
      sentAt: "2026-12-29T16:53:00",
      subject: "Re: Ad hoc DDQ questions – Q4 manager review",
      body: `Hi Ops,

Thank you for your request – please find our responses to the questions below.

1. ESG factors are integrated into our investment process through our internal research and due diligence framework.

2. We maintain a comprehensive cybersecurity programme, including regular security assessments and penetration testing.

3. Key person risk is mitigated through succession planning, documented processes and cross-training.

Please let us know if you require any additional information.

Kind regards,
Tomás Rivera`,
      repliedTo: {
        messageId: "MSG-001",
        from: {
          name: "Ops Desk",
          email: "ops@custodybank.example",
        },
        body: `Hello team,

As part of our ongoing manager review for Custody Bank, could you please help with the questions below?

1. How are ESG factors integrated into the investment process?
2. Please describe your cybersecurity programme and the date of the last penetration test?
3. What arrangements are in place to mitigate key person risk?

We would appreciate a response by end of next week.

Kind regards,
Ops Desk
Custody Bank`,
      },
      attachments: [],
    },
    {
      messageId: "MSG-001",
      direction: "INCOMING",
      from: {
        name: "Ops Desk",
        email: "ops@custodybank.example",
      },
      to: [
        {
          name: "DDQ Team",
          email: "ddq@firm.com",
        },
      ],
      cc: [],
      sentAt: "2026-12-29T15:44:00",
      subject: "Ad hoc DDQ questions – Q4 manager review",
      body: `Hello team,

As part of our ongoing manager review for Custody Bank, could you please help with the questions below?

1. How are ESG factors integrated into the investment process?
2. Please describe your cybersecurity programme and the date of the last penetration test?
3. What arrangements are in place to mitigate key person risk?

We would appreciate a response by end of next week.

Kind regards,
Ops Desk
Custody Bank`,
      repliedTo: null,
      attachments: [],
    },
  ],
};

  return res.status(200).json({
    success: true,
    message: "Case messages fetched successfully",
    data: thread,
  });
};


const getCaseInsights = (req, res) => {
  try {
    const { caseId } = req.params;

    if (caseId !== "29760998") {
      return res.status(404).json({
        success: false,
        message: "Case not found",
      });
    }

    const insights = {
      caseId: "29760998",
      title: "Extracted questions & drafted answers",
      description:
        "Drafts use only approved, unexpired knowledge-library entries; anything without a match goes to an SME.",
      classification: {
        requestType: "DDQ – Ad hoc question",
        confidence: 93,
        suggestedPriority: "Medium",
        sentiment: "Neutral",
        answerCoverage: 67,
        entities: ["AUM"],
      },

      questions: [
        {
          questionId: "Q1",
          question:
            "As part of our ongoing manager review for Northgate Endowment, could you please help with the questions below?",

          status: "SME_REQUIRED",
          hasDraft: false,
          draftAnswer: null,

          warning: {
            type: "WARNING",
            message:
              "No approved content found — SME needed. No draft was written.",
          },

          confidence: null,
          knowledgeReference: null,

          feedback: {
            helpful: null,
            notHelpful: null,
          },
        },

        {
          questionId: "Q2",
          question:
            "Can you confirm whether your Business Continuity Plan is tested annually?",

          status: "DRAFTED",
          hasDraft: true,

          draftAnswer:
            "The firm maintains a documented Business Continuity Plan covering all critical functions. The plan, including disaster recovery for core systems, is tested at least annually and results are reviewed by the Operational Risk Committee.",

          warning: null,
          confidence: 85,

          knowledgeReference: {
            referenceId: "RSP-1042",
            title: "Business continuity plan",
            status: "APPROVED",
          },

          feedback: {
            helpful: null,
            notHelpful: null,
          },
        },

        {
          questionId: "Q3",
          question:
            "What is the firm's current AUM as of the latest quarter end?",

          status: "DRAFTED",
          hasDraft: true,

          draftAnswer:
            "Firm-wide assets under management are published quarterly in the corporate fact sheet. The latest approved figure should be quoted from the current quarter fact sheet attached to this response.",

          warning: null,
          confidence: 84,

          knowledgeReference: {
            referenceId: "RSP-1155",
            title: "Assets under management",
            status: "APPROVED",
          },

          feedback: {
            helpful: null,
            notHelpful: null,
          },
        },
      ],
    };

    return res.status(200).json({
      success: true,
      message: "Case insights fetched successfully",
      data: insights,
    });
  } catch (error) {
    console.error("GET CASE INSIGHTS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch case insights",
      error: error.message,
    });
  }
};


module.exports = {
  getCases,
  getAssignees,
  getCaseById,
  getCaseStages,
  getCaseMessages,
  getCaseInsights
};
