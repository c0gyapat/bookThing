import { Router } from "express";
import {
	getUserData,
	loginUser,
	registerUser,
} from "../controllers/authControllers.js";

const router = Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/user", getUserData);

export default router;
