// routes/detectRoute.js
import express from "express";
import { detectDeforestation } from "../controllers/detectController.js";

const router = express.Router();

router.post("/detect", detectDeforestation);

export default router;
