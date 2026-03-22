import { useEvents } from "../context/EventContext";

const EventCard = ({ event }) => {
  const { lastClicked, selectEvent } = useEvents();

  return (
    <div
      onClick={() => selectEvent(event.id)}
      className={`p-4 border rounded cursor-pointer ${
        lastClicked === event.id ? "bg-yellow-200" : ""
      }`}
    >
      <h2 className="text-xl font-bold">{event.name}</h2>
      <p>{event.description}</p>
    </div>
  );
};

export default EventCard;