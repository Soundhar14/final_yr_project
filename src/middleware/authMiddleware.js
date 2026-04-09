const jwt = require('jsonwebtoken');

exports.authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      status: "error",
      message: "Invalid token",
      code: "UNAUTHORIZED"
    });
  }

  try {
    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded; // { userId }

    next();
  } catch (error) {
    return res.status(401).json({
      status: "error",
      message: "Invalid token",
      code: "UNAUTHORIZED"
    });
  }
};