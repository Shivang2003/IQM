const getMyMailboxes = (req, res) => {
  const mailboxes = [
    {
      id: "MB-101",
      name: "DDQ",
      email: "ddq@firm.com",
      open: 44,
      new24h: 14,
      unassigned: 4,
      breached: 15,
      lastSynced: "2026-12-23T14:19:00Z"
    },
    {
      id: "MB-102",
      name: "Fund Stats Intl",
      email: "fundstatsintl@firm.com",
      open: 29,
      new24h: 5,
      unassigned: 1,
      breached: 6,
      lastSynced: "2026-12-23T13:19:00Z"
    },
    {
      id: "MB-103",
      name: "Investor Relations",
      email: "ir@firm.com",
      open: 18,
      new24h: 8,
      unassigned: 2,
      breached: 3,
      lastSynced: "2026-12-23T15:00:00Z"
    }
  ];

  res.status(200).json({
    success: true,
    message: "Mailboxes fetched successfully",
    data: {
      totalMailboxes: mailboxes.length,
      mailboxes
    }
  });
};

module.exports = { getMyMailboxes };