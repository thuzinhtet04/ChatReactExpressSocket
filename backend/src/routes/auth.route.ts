import { Router } from "express";
import { checkAuth, login, logout, signup, uploadProfilePic } from "../controllers/auth.controller";
import multer from "multer";
import { protectedRoute } from "../middlewares/auth.middleware";
// 2. Configure Multer (handles the file in memory)
const upload = multer({ storage: multer.memoryStorage() });
const router = Router();

router.post("/signup", signup);
router.post("/sign-in", login);
router.put("/update-profile-pic", protectedRoute, upload.single("image"), uploadProfilePic);
router.get("/check", protectedRoute, checkAuth);
router.post("/logout", logout);
export default router;
