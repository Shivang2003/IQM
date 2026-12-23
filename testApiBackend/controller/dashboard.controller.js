
const getDashboard = (req, res) => {
  const dashboardData = {
    cards: [
      {
        id: "totalOpenTasks",
        title: "Total Open Tasks",
        count: 24,
        icon: "list-todo",
        color: {
          background: "#DBEAFE",
          text: "#2563EB"
        },
        details: [
          {
            taskId: "TSK-101",
            title: "Review Fund Statistics Report",
            caseId: "IQM-1001",
            mailbox: "Fund Stats",
            priority: "HIGH",
            status: "OPEN",
            due: "2026-12-24T10:00:00Z"
          },
          {
            taskId: "TSK-102",
            title: "Verify Portfolio Data",
            caseId: "IQM-1002",
            mailbox: "ACE",
            priority: "MEDIUM",
            status: "OPEN",
            due: "2026-12-25T12:00:00Z"
          }
        ]
      },
      {
        id: "assignedToMe",
        title: "Assigned To Me",
        count: 8,
        icon: "user-check",
        color: {
          background: "#F3E8FF",
          text: "#9333EA"
        },
        details: [
          {
            taskId: "TSK-103",
            title: "Validate NAV Calculation",
            caseId: "IQM-1003",
            mailbox: "Fund Stats",
            priority: "HIGH",
            status: "OPEN",
            due: "2026-12-23T18:00:00Z"
          },
          {
            taskId: "TSK-104",
            title: "Check Missing Documents",
            caseId: "IQM-1004",
            mailbox: "ACE",
            priority: "LOW",
            status: "OPEN",
            due: "2026-12-24T14:00:00Z"
          }
        ]
      },
      {
        id: "dueSoon",
        title: "Due Soon",
        count: 5,
        icon: "clock",
        color: {
          background: "#FEF3C7",
          text: "#D97706"
        },
        details: [
          {
            taskId: "TSK-105",
            title: "Complete Monthly Report",
            caseId: "IQM-1005",
            mailbox: "Fund Stats",
            priority: "HIGH",
            status: "OPEN",
            due: "2026-12-23T17:00:00Z"
          },
          {
            taskId: "TSK-106",
            title: "Verify Investor Details",
            caseId: "IQM-1006",
            mailbox: "ACE",
            priority: "MEDIUM",
            status: "OPEN",
            due: "2026-12-23T19:00:00Z"
          }
        ]
      },
      {
        id: "overdue",
        title: "Overdue",
        count: 3,
        icon: "alert-triangle",
        color: {
          background: "#FEE2E2",
          text: "#DC2626"
        },
        details: [
          {
            taskId: "TSK-107",
            title: "Resolve Data Discrepancy",
            caseId: "IQM-1007",
            mailbox: "Fund Stats",
            priority: "HIGH",
            status: "OVERDUE",
            due: "2026-12-22T10:00:00Z"
          },
          {
            taskId: "TSK-108",
            title: "Review Pending Submission",
            caseId: "IQM-1008",
            mailbox: "ACE",
            priority: "MEDIUM",
            status: "OVERDUE",
            due: "2026-12-22T15:00:00Z"
          }
        ]
      }
    ]
  };

  res.status(200).json({
    success: true,
    message: "Dashboard data fetched successfully",
    data: dashboardData
  });
};

module.exports = { getDashboard };
