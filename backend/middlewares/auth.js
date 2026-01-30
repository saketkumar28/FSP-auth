import jwt from "jsonwebtoken";

const ensureAuthenticated = (req, res, next) => {
  // 1. Get token from header (usually "Bearer <token>")
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return res.status(403).json({
      message: "Unauthorized, JWT token is required",
      success: false,
    });
  }

  try {
    // 2. Verify the token
    const decoded = jwt.verify(authHeader, process.env.JWT_SECRET);

    // 3. Attach user info to the request for the next function to use
    req.user = decoded;

    // 4. Move to the next step (the controller)
    next();
  } catch (err) {
    return res.status(403).json({
      message: "Unauthorized, JWT token wrong or expired",
      success: false,
    });
  }
};

export default ensureAuthenticated;
