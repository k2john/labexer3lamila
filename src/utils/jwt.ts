import jwt from "jsonwebtoken";

const getSecret = () => process.env.JWT_SECRET || "secret";

export const generateToken = (user: any) => {
  return jwt.sign(
    { id: user.id, role: user.role },
    getSecret(),
    { expiresIn: "1h" }
  );
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, getSecret());
};
