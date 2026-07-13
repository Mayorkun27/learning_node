import express from "express";
import { registerClient, loginClient, getUsers, logoutClient } from "../controller/authcontroller.js";
const router = express.Router();

router.use(express.json())
router.use(express.urlencoded({ extended : false }));

router.post("/register", registerClient);

router.post("/login", loginClient);

router.post('/logout', logoutClient);

router.get("/user", getUsers);

export default router;