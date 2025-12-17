import asyncHandler from "express-async-handler";
import Event from "../models/Event.js";

// POST /api/events
export const createEvent = asyncHandler(async (req, res) => {
  const { title, description, dateTime, location, capacity } = req.body;

  const event = await Event.create({
    title,
    description,
    dateTime,
    location,
    capacity,
    imageUrl: req.file ? `/uploads/${req.file.filename}` : null,
    createdBy: req.user._id,
  });

  res.status(201).json(event);
});

// GET /api/events
export const getEvents = asyncHandler(async (req, res) => {
  const events = await Event.find({ dateTime: { $gte: new Date() } })
    .sort({ dateTime: 1 })
    .populate("createdBy", "name")
    .populate("attendees", "name");
  res.json(events);
});

// GET /api/events/me
export const getMyEvents = asyncHandler(async (req, res) => {
  const created = await Event.find({ createdBy: req.user._id }).sort({
    dateTime: 1,
  });
  const attending = await Event.find({ attendees: req.user._id }).sort({
    dateTime: 1,
  });
  res.json({ created, attending });
});

// PUT /api/events/:id
export const updateEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) {
    res.status(404);
    throw new Error("Event not found");
  }
  if (event.createdBy.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Not authorized to edit this event");
  }

  const { title, description, dateTime, location, capacity } = req.body;
  if (title) event.title = title;
  if (description) event.description = description;
  if (dateTime) event.dateTime = dateTime;
  if (location) event.location = location;
  if (capacity) event.capacity = capacity;
  if (req.file) event.imageUrl = `/uploads/${req.file.filename}`;

  const updated = await event.save();
  res.json(updated);
});

// DELETE /api/events/:id
export const deleteEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) {
    res.status(404);
    throw new Error("Event not found");
  }
  if (event.createdBy.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Not authorized to delete this event");
  }

  await event.deleteOne();
  res.json({ message: "Event removed" });
});
