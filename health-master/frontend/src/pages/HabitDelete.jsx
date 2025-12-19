import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getHabits, deleteHabit } from "../api/axios";

export default function HabitDelete() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const initial = location.state?.habit || null;
  const [habit, setHabit] = useState(initial);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      if (!initial) {
        try {
          const res = await getHabits();
          const found = res.data.find((h) => String(h.id) === String(id));
          setHabit(found || null);
        } catch {
          setError("Failed to load habit.");
        }
      }
    };
    load();
  }, [id, initial]);

  const confirmDelete = async () => {
    try {
      await deleteHabit(id);
      navigate("/habits");
    } catch {
      setError("Failed to delete habit.");
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Delete Habit</h2>
        <p className="text-gray-600">This action cannot be undone.</p>
      </div>
      {error && (
        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r">
          <p>{error}</p>
        </div>
      )}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900">{habit?.name || "Unnamed Habit"}</h3>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={confirmDelete}
          className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors"
        >
          Delete Habit
        </button>
        <button
          onClick={() => navigate("/habits")}
          className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium px-4 py-2 rounded-lg transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
