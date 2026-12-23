const authMiddleware = (req, res, next) => {
    req.user = {
        id: "user123",
        mailboxes: ["mailbox1", "mailbox2"]
    };

    next();
};

module.exports = authMiddleware;