const EventCard = ({ event, user, onJoin, onLeave, onEdit, onDelete }) => {
  const isCreator = user && event.createdBy && event.createdBy._id === user._id;
  const isAttending = user && event.attendees?.some((a) => a._id === user._id);
  const spotsLeft = event.capacity - (event.attendees?.length || 0);
  const isFull = spotsLeft <= 0;

  return (
    <div className="event-card">
      {event.imageUrl && (
        <img src={event.imageUrl} alt={event.title} className="event-img" />
      )}
      <h3>{event.title}</h3>
      <p>{event.description}</p>
      <p>
        <strong>When:</strong> {new Date(event.dateTime).toLocaleString()}
      </p>
      <p>
        <strong>Where:</strong> {event.location}
      </p>
      <p>
        <strong>Capacity:</strong> {event.attendees?.length || 0}/
        {event.capacity} ({isFull ? "Full" : `${spotsLeft} left`})
      </p>
      <div className="event-actions">
        {user && !isCreator && (
          <>
            {isAttending ? (
              <button onClick={onLeave}>Leave</button>
            ) : (
              <button disabled={isFull} onClick={onJoin}>
                {isFull ? "Full" : "Join"}
              </button>
            )}
          </>
        )}
        {isCreator && (
          <>
            <button onClick={onEdit}>Edit</button>
            <button onClick={onDelete}>Delete</button>
          </>
        )}
      </div>
    </div>
  );
};

export default EventCard;
