// src/components/EventForm.jsx
import { useState, useEffect } from "react";

const EventForm = ({ onSubmit, initialData, submitLabel }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    dateTime: "",
    location: "",
    capacity: 10,
    image: null,
  });

  useEffect(() => {
    if (!initialData) return;

    const next = {
      title: initialData.title || "",
      description: initialData.description || "",
      dateTime: initialData.dateTime
        ? new Date(initialData.dateTime).toISOString().slice(0, 16)
        : "",
      location: initialData.location || "",
      capacity: initialData.capacity || 10,
      image: null,
    };

    setForm((prev) => {
      const same =
        prev.title === next.title &&
        prev.description === next.description &&
        prev.dateTime === next.dateTime &&
        prev.location === next.location &&
        Number(prev.capacity) === Number(next.capacity) &&
        prev.image === next.image;

      return same ? prev : next;
    });
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setForm((f) => ({ ...f, image: files[0] }));
    } else {
      setForm((f) => ({ ...f, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form className="event-form" onSubmit={handleSubmit}>
      <input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
        required
      />
      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        required
      />
      <input
        type="datetime-local"
        name="dateTime"
        value={form.dateTime}
        onChange={handleChange}
        required
      />
      <input
        name="location"
        placeholder="Location"
        value={form.location}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="capacity"
        min="1"
        value={form.capacity}
        onChange={handleChange}
        required
      />
      <input
        type="file"
        name="image"
        accept="image/*"
        onChange={handleChange}
      />
      <button type="submit">{submitLabel || "Save Event"}</button>
    </form>
  );
};

export default EventForm;
