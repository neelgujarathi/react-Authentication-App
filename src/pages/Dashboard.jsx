import { getUser, clearUser } from "../utils/storage";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const user = getUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    clearUser();
    navigate("/");
  };

  return (
    <div className="h-screen flex flex-col justify-center items-center">
      <h1 className="text-2xl mb-4">Welcome {user?.name}</h1>
      <p className="mb-4">{user?.email}</p>

      <button
        onClick={handleLogout}
        className="bg-red-500 text-white px-6 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
};

export default Dashboard;