const getMyTasks = (req, res) => {
  res.status(200).json({
    data: {
      type: "crud",
      subType: "table",
      headers: [
        "Due",
        "Task",
        "Case",
        "Subject",
        "Mailbox",
        "Priority"
      ],
      subheaders: [null, null, null, null, null, null],
      data: [
        {
          Due: {
            type: "text",
            subType: "date",
            align: "left",
            value: "24 Dec 2026, 4:00 PM",
            sortValue: "2026-12-24T10:30:00Z"
          },
          Task: {
            type: "text",
            subType: "default",
            align: "left",
            value: "Review Fund Statistics",
            sortValue: "Review Fund Statistics"
          },
          Case: {
            type: "link",
            subType: "navigation",
            align: "left",
            value: "IQM-1001",
            sortValue: "IQM-1001",
            id: "IQM-1001"
          },
          Subject: {
            type: "text",
            subType: "default",
            align: "left",
            value: "Monthly Fund Performance Report",
            sortValue: "Monthly Fund Performance Report"
          },
          Mailbox: {
            type: "text",
            subType: "default",
            align: "left",
            value: "Fund Stats",
            sortValue: "Fund Stats"
          },
          Priority: {
  type: "crud",
  subType: {
    type: "pill",
    color: "red"
  },
  align: "center",
  value: "HIGH",
  sortValue: 3
},
          taskId: "TSK-101"
        },
        {
          Due: {
            type: "text",
            subType: "date",
            align: "left",
            value: "25 Dec 2026, 3:30 PM",
            sortValue: "2026-12-25T10:00:00Z"
          },
          Task: {
            type: "text",
            subType: "default",
            align: "left",
            value: "Verify Portfolio Data",
            sortValue: "Verify Portfolio Data"
          },
          Case: {
            type: "link",
            subType: "navigation",
            align: "left",
            value: "IQM-1002",
            sortValue: "IQM-1002",
            id: "IQM-1002"
          },
          Subject: {
            type: "text",
            subType: "default",
            align: "left",
            value: "Portfolio Reconciliation",
            sortValue: "Portfolio Reconciliation"
          },
          Mailbox: {
            type: "text",
            subType: "default",
            align: "left",
            value: "ACE",
            sortValue: "ACE"
          },
          Priority: {
  type: "crud",
  subType: {
    type: "pill",
    color: "YELLOW"
  },
  align: "center",
  value: "MEDIUM",
  sortValue: 3
},
          taskId: "TSK-102"
        }
      ]
    },
    message: "My tasks fetched successfully",
    operation: "Success"
  });
};

module.exports = { getMyTasks };