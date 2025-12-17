import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
import {
  createEvent,
  getEvents,
  updateEvent,
  deleteEvent,
  getMyEvents,
} from "../controllers/eventController.js";
import { joinEvent, leaveEvent } from "../controllers/rsvpController.js";

const router = express.Router();

router.get("/", getEvents);
router.get("/me", protect, getMyEvents);
router.post("/", protect, upload.single("image"), createEvent);
router.put("/:id", protect, upload.single("image"), updateEvent);
router.delete("/:id", protect, deleteEvent);

router.post("/:id/rsvp", protect, joinEvent);
router.delete("/:id/rsvp", protect, leaveEvent);

export default router;
