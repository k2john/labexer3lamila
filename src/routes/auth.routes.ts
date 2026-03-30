import { Router } from "express";
import { register, login } from "../controllers/auth.controller";
import { authenticate } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";

const router = Router();

router.post("/register", register);
router.post("/login", login);

router.get("/user-profile", authenticate, (req, res) => {
  res.json({ message: "Welcome to your profile." });
});

router.get(
  "/admin-dashboard",
  authenticate,
  authorize("ADMIN"),
  (req, res) => {
    res.json({ message: "Welcome to the Admin Dashboard" });
  }
);

export default router;
