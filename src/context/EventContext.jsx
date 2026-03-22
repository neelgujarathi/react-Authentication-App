import { createContext, useContext, useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

const EventContext = createContext();

export const EventProvider = ({ children }) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [lastClicked, setLastClicked] = useState(
    localStorage.getItem("lastEvent") || null
  );

  const fetchEvents = async () => {
    setLoading(true);
    const snapshot = await getDocs(collection(db, "events"));
    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    setEvents(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

 const filteredEvents = events.filter((e) =>
  e?.name?.toLowerCase().includes(search.toLowerCase())
);
  const selectEvent = (id) => {
    setLastClicked(id);
    localStorage.setItem("lastEvent", id);
  };

  return (
    <EventContext.Provider
      value={{
        events: filteredEvents,
        loading,
        setSearch,
        lastClicked,
        selectEvent
      }}
    >
      {children}
    </EventContext.Provider>
  );
};

export const useEvents = () => useContext(EventContext);