import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import EventCard from "../components/EventCard";
import EventForm from "../components/EventForm";

const EventsPage = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [editingEvent, setEditingEvent] = useState(null);
  const [error, setError] = useState("");

  const fetchEvents = async () => {
    try {
      const { data } = await api.get("/api/events");
      setEvents(data);
    } catch {
      setError("Failed to load events");
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleCreate = async (form) => {
    try {
      const fd = new FormData();

      // normalize dateTime
      const payload = {
        ...form,
        dateTime: form.dateTime ? new Date(form.dateTime).toISOString() : "",
      };

      Object.entries(payload).forEach(([k, v]) => {
        if (v !== null && v !== undefined && v !== "") {
          fd.append(k, v);
        }
      });

      await api.post("/api/events", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setEditingEvent(null);
      fetchEvents();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create event");
    }
  };

  const handleUpdate = async (form) => {
    try {
      const fd = new FormData();

      const payload = {
        ...form,
        dateTime: form.dateTime ? new Date(form.dateTime).toISOString() : "",
      };

      Object.entries(payload).forEach(([k, v]) => {
        if (v !== null && v !== undefined && v !== "") {
          fd.append(k, v);
        }
      });

      await api.put(`/api/events/${editingEvent._id}`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setEditingEvent(null);
      fetchEvents();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update event");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this event?")) return;
    try {
      await api.delete(`/api/events/${id}`);
      fetchEvents();
    } catch {
      setError("Failed to delete event");
    }
  };

  const handleJoin = async (id) => {
    try {
      await api.post(`/api/events/${id}/rsvp`);
      fetchEvents();
    } catch (err) {
      alert(err.response?.data?.message || "Cannot join event");
    }
  };

  const handleLeave = async (id) => {
    try {
      await api.delete(`/api/events/${id}/rsvp`);
      fetchEvents();
    } catch {
      alert("Failed to leave event");
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Upcoming Events</h1>
      </div>

      {user && (
        <div className="form-wrapper">
          <h2>{editingEvent ? "Edit Event" : "Create Event"}</h2>
          <EventForm
            initialData={editingEvent}
            onSubmit={editingEvent ? handleUpdate : handleCreate}
            submitLabel={editingEvent ? "Update" : "Create"}
          />
        </div>
      )}

      {error && <p className="error-text">{error}</p>}

      <div className="events-grid">
        {events.map((evt) => (
          <EventCard
            key={evt._id}
            event={evt}
            user={user}
            onJoin={() => handleJoin(evt._id)}
            onLeave={() => handleLeave(evt._id)}
            onEdit={() => setEditingEvent(evt)}
            onDelete={() => handleDelete(evt._id)}
          />
        ))}
      </div>
    </div>
  );
};

export default EventsPage;
