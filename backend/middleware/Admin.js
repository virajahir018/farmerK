const Admin = (req, res, next) => {
    if (req.session.userRole !== "admin") {
        return res.status(403).json({
            message: "Admin access denied"
        });
    }

    next();
};

module.exports = Admin;