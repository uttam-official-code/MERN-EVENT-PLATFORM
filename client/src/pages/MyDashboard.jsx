import { useEffect, useState } from "react";
import api from "../api/axios";

const MyDashboard = () => {
  const [created, setCreated] = useState([]);
  const [attending, setAttending] = useState([]);

  useEffect(() => {
    const fetchMy = async () => {
      const { data } = await api.get("/api/events/me");
      setCreated(data.created);
      setAttending(data.attending);
    };
    fetchMy();
  }, []);

  return (
    <div className="page">
      <h1>My Dashboard</h1>
      <h2>Events I Created</h2>
      <ul>
        {created.map((e) => (
          <li key={e._id}>
            {e.title} – {new Date(e.dateTime).toLocaleString()}
          </li>
        ))}
      </ul>
      <h2>Events I am Attending</h2>
      <ul>
        {attending.map((e) => (
          <li key={e._id}>
            {e.title} – {new Date(e.dateTime).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MyDashboard;
