import { Router } from "express";
import { protectedRoute } from "../middlewares/auth.middleware";
import { getMessages, getUsersForSidebar, sendMessage } from "../controllers/message.controller";
import multer from "multer";
const upload = multer({ storage: multer.memoryStorage() });

const router = Router();

router.get("/user", protectedRoute, getUsersForSidebar);
router.get("/:id", protectedRoute, getMessages);
router.post("/send/:id", protectedRoute, upload.single("image"), sendMessage);

export default router;
