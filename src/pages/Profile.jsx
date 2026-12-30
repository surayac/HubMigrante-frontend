import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import ProfileHeader from "../components/ProfileHeader";
import EditProfileForm from "../components/EditProfileForm";
import SimulationList from "../components/SimulationList";
import toast from "react-hot-toast";
import MyToast from "../components/toasts/MyToast";
import ConfirmToast from "../components/toasts/ConfirmToast";
import { deleteSimulation } from "../services/SimulationService";
import { getMyUser } from "../services/UserService";
import api from "../services/ApiUser";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();
  const { token, logout } = useAuth();

  const [user, setUser] = useState(null);
  const [simulations, setSimulations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const [editing, setEditing] = useState(false);
  const [deletingSimId, setDeletingSimId] = useState(null);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    async function load() {
      try {
        const u = await getMyUser();
        const sims = await api.get("/api/v1/simulations/me");
        setUser(u);
        setSimulations(sims.data);
      } catch {
        setLoadFailed(true);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [token, attempt]);

  const retryLoad = () => {
    setLoadFailed(false);
    setLoading(true);
    setAttempt((n) => n + 1);
  };

  const handleDeleteSimulation = (id) => {
    toast.custom((t) => (
      <ConfirmToast
        id={t.id}
        message="Delete this simulation?"
        onConfirm={async () => {
          setDeletingSimId(id);

          try {
            await deleteSimulation(id);

            setSimulations((prev) => prev.filter((s) => s.simulationId !== id));

            toast.custom((t) =>
              <MyToast
                id={t.id}
                title="Simulation deleted"
                message="The simulation was removed."
                type="success"
              />
            );
          } catch {
            toast.custom((t) =>
              <MyToast
                id={t.id}
                title="Error"
                message="Could not delete the simulation."
                type="error"
              />
            );
          } finally {
            setDeletingSimId(null);
            toast.dismiss(t.id);
          }
        }}
      />
    ), { duration: Infinity });
  };

  if (!token) return <p className="text-center mt-10">You are not logged in.</p>;
  if (loading) return <p className="text-center mt-10">Loading…</p>;

  if (loadFailed) {
    return (
      <section className="flex flex-col items-center gap-4 mt-20 px-6 text-center">
        <p className="text-gray-700">We couldn't load your profile. Please try again.</p>
        <button
          onClick={retryLoad}
          className="bg-brand text-white px-6 py-2 rounded-lg font-semibold transition-colors hover:bg-brand-dark cursor-pointer"
        >
          Try again
        </button>
      </section>
    );
  }

  return (
    <section className="min-h-screen w-full bg-white text-gray-900">
      <div className="max-w-3xl mx-auto mt-20 px-6 pb-16 flex flex-col items-center gap-10">

        <ProfileHeader
          user={user}
          onEdit={() => setEditing(true)}
          onLogout={() => {
            logout();
            window.location.href = "/";
          }}
        />

        {editing && (
          <EditProfileForm
            user={user}
            onClose={() => setEditing(false)}
            onSuccess={(updatedUser) => setUser(updatedUser)} 
          />
        )}

        <div className="w-full bg-gray-100/80 rounded-2xl p-8 shadow-md flex flex-col items-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
            My Simulations
          </h3>

          <SimulationList
            simulations={simulations}
            onDelete={handleDeleteSimulation}
            deletingSimId={deletingSimId}
          />

          <button
            onClick={() => navigate("/simulation")}
            className="mt-8 bg-brand text-white px-7 py-3 rounded-lg font-semibold transition-colors hover:bg-brand-dark cursor-pointer mx-auto"
          >
            Create Simulation
          </button>
        </div>

      </div>
    </section>
  );
}
