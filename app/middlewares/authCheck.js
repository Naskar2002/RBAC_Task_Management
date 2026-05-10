const jwt = require("jsonwebtoken");

const authCheck = (req, res, next) => {
  if (req.cookies && req.cookies.token) {
    jwt.verify(req.cookies.token, process.env.JWT_SECRET_KEY, (err, data) => {
      if (err) {
        return res.status(400).json({
          status: false,
          message: "invalid token",
        });
      }
      req.user = data;
      next();
    });
  } else {
    return res.status(401).json({
      status: false,
      message: "Unauthorized: No token provided. Please log in.",
    }); 
  }
};

module.exports = authCheck;
