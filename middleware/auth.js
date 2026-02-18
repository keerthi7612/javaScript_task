import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  //read the authentication header
  const header = req.headers.authorization;
  //check hearder existing
  if (!header) return res.status(401).json({ message: "No token" });

  //token consist of["bearer token"] so split ["bearer","token"] to get the token
  const token = header.split(" ")[1];

  try {
    const decoded = jwt.verify(token, "secretKey");
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};
