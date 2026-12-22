import { useState } from "react";
import { updateMyUser } from "../services/UserService";
import toast from "react-hot-toast";
import MyToast from "./toasts/MyToast";
import { useNavigate } from "react-router-dom";

export default function EditProfileForm({ user, onClose, onSuccess = () => {} }) {
    const navigate = useNavigate();

    const [name, setName] = useState(user?.name || "");
    const [email, setEmail] = useState(user?.email || "");
    const [password, setPassword] = useState("");

    const handleSubmit = async () => {
        try {
            const updatedUser = await updateMyUser({
                name,
                email,
                password: password || null
            });

            toast.custom((t) =>
                <MyToast
                    id={t.id}
                    title="Profile updated"
                    message="Your information was saved successfully."
                    type="success"
                />
            );
            onSuccess(updatedUser);
            onClose();
           // navigate("/profile", { replace: true });
        } catch (err) {
            console.error("Error updating profile:", err);
            toast.custom((t) =>
                <MyToast
                    id={t.id}
                    title="Update failed"
                    message="Could not update your profile."
                    type="error"
                />
            );
        }
    };

    return (
        <section className="w-full bg-white rounded-xl p-6 shadow-md border"
            aria-labelledby="edit-profile">
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
                Edit Profile
            </h3>

            <section className="flex flex-col gap-4">
                <label htmlFor="name">Full Name</label>
                <input
                    id="name"
                    className="border rounded-lg px-3 py-2"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                />

                <label htmlFor="email" className="sr-only">Email</label>
                <input
                    id="email"
                    className="border rounded-lg px-3 py-2"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                />

                <label htmlFor="password" className="sr-only">New Password</label>
                <input
                    id="password"
                    className="border rounded-lg px-3 py-2"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="New Password"
                />

                <section className="flex gap-4 mt-4 justify-center">
                    <button
                        onClick={handleSubmit}
                        className="bg-brand text-white font-semibold px-6 py-2 rounded-lg hover:bg-brand-dark transition-colors cursor-pointer"
                    >
                        Save
                    </button>

                    <button
                        onClick={onClose}
                        className="bg-white text-ink font-semibold px-6 py-2 rounded-lg border-2 border-ink hover:bg-brand-pale transition-colors cursor-pointer"
                    >
                        Cancel
                    </button>
                </section>
            </section>
        </section>
    );
}
