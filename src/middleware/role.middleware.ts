import { Request, Response, NextFunction } from "express";

type Role = "USER" | "ADMIN";

export const authorize = (role: Role) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user as { role?: Role } | undefined;

    if (!user?.role || user.role !== role) {
      return res.status(403).json({ message: "Forbidden" });
    }

    next();
  };
};
