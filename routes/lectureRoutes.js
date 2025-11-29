import express from "express";
import { getLectures, createLecture, updateLecture, deleteLecture } from "../controllers/lectureController.js";

const router = express.Router();

router.get("/", getLectures);
router.post("/", createLecture);
router.put("/:id", updateLecture);
router.delete("/:id", deleteLecture);

export default router;
