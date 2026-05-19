const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startWith("Bearer ")) {
        return res.status(401).json({ message: "Invalid Token" });
    }
    const token = authHeader.split(" ")[1];
    try {
        const decoded = jwt.verify(token, process.env.SecretJWT);
        req.user = decoded.id;
        next();
    } catch (error) {
        res.status(401).json({ message: "Invalid Token" });
    }
}