import { Router } from "express";
import { loginUser, logoutUser, reisterUser } from "../controllers/user.controller.js";

const router = Router();

router.route('/register').post(reisterUser);
router.route('/login').post(loginUser);
router.route('/logout').post(logoutUser);

export default router;