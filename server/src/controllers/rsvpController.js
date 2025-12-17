import asyncHandler from "express-async-handler";
import Event from "../models/Event.js";
import mongoose from "mongoose";

// POST /api/events/:id/rsvp
export const joinEvent = asyncHandler(async (req, res) => {
  const userId = new mongoose.Types.ObjectId(req.user._id);
  const eventId = req.params.id;

  const updatedEvent = await Event.findOneAndUpdate(
    {
      _id: eventId,
      attendees: { $ne: userId },
      $expr: { $lt: [{ $size: "$attendees" }, "$capacity"] },
    },
    { $addToSet: { attendees: userId } },
    { new: true }
  );

  if (!updatedEvent) {
    // Either event full, user already joined, or event not found
    return res.status(409).json({ message: "Event is full or already joined" });
  }

  res.json(updatedEvent);
});

// DELETE /api/events/:id/rsvp
export const leaveEvent = asyncHandler(async (req, res) => {
  const userId = new mongoose.Types.ObjectId(req.user._id);
  const eventId = req.params.id;

  const updatedEvent = await Event.findOneAndUpdate(
    { _id: eventId, attendees: userId },
    { $pull: { attendees: userId } },
    { new: true }
  );

  if (!updatedEvent) {
    return res.status(404).json({ message: "RSVP not found" });
  }

  res.json(updatedEvent);
});
