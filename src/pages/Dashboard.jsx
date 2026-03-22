import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventContext";
import { clearUser } from "../utils/storage";
import { useNavigate } from "react-router-dom";
import EventCard from "../components/EventCard";
import Skeleton from "../components/Skeleton";

const Dashboard = () => {
  const { user } = useAuth();
  const { events, loading, setSearch } = useEvents();
  const navigate = useNavigate();

  const handleLogout = () => {
    clearUser();
    navigate("/");
  };

  return (
    <div className="p-6">
      <h1 className="text-xl mb-2">Welcome {user?.name}</h1>

      <input
        placeholder="Search events..."
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 mb-4"
      />

      {loading ? (
        <div className="grid grid-cols-3 gap-4">
          <Skeleton />
          <Skeleton />
          <Skeleton />
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {events.map(e => (
            <EventCard key={e.id} event={e} />
          ))}
        </div>
      )}

      <button
        onClick={handleLogout}
        className="mt-6 bg-red-500 text-white px-4 py-2"
      >
        Logout
      </button>
    </div>
  );
};

export default Dashboard;