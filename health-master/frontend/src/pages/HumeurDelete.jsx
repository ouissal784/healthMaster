import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getHumeurs, deleteHumeur } from "../api/axios";

export default function HumeurDelete() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const initial = location.state?.humeur || null;
  const [humeur, setHumeur] = useState(initial);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      if (!initial) {
        try {
          const res = await getHumeurs();
          const found = res.data.find((h) => String(h.id) === String(id));
          setHumeur(found || null);
        } catch {
          setError("Failed to load mood entry.");
        }
      }
    };
    load();
  }, [id, initial]);

  const confirmDelete = async () => {
    try {
      await deleteHumeur(id);
      navigate("/humeurs");
    } catch {
      setError("Failed to delete mood entry.");
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Delete Mood Entry</h2>
        <p className="text-gray-600">This action cannot be undone.</p>
      </div>
      {error && (
        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r">
          <p>{error}</p>
        </div>
      )}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 capitalize">{humeur?.emotion || ""}</h3>
        <p className="text-gray-600 mt-2">Intensity: {humeur?.humeur_score}/5</p>
        <p className="text-gray-600 mt-2">{humeur?.note || ""}</p>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={confirmDelete}
          className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors"
        >
          Delete Entry
        </button>
        <button
          onClick={() => navigate("/humeurs")}
          className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium px-4 py-2 rounded-lg transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
