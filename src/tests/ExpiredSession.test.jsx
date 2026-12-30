import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { useEffect } from "react";
import { render, screen, act } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import PrivateRoute from "../application/PrivateRoute";
import { AuthProvider } from "../context/AuthContext";
import api from "../services/ApiUser";

const originalAdapter = api.defaults.adapter;

function respondWith(status) {
    api.defaults.adapter = (config) =>
        Promise.reject(Object.assign(new Error(`Status ${status}`), {
            config,
            response: { status, config, data: {} },
        }));
}

function ProfilePage() {
    useEffect(() => {
        api.get("/api/v1/users/me").catch(() => {});
    }, []);
    return <p>Profile page</p>;
}

function renderProfile() {
    return render(
        <AuthProvider>
            <Toaster />
            <MemoryRouter initialEntries={["/profile"]}>
                <Routes>
                    <Route path="/login" element={<p>Login page</p>} />
                    <Route
                        path="/profile"
                        element={
                            <PrivateRoute>
                                <ProfilePage />
                            </PrivateRoute>
                        }
                    />
                </Routes>
            </MemoryRouter>
        </AuthProvider>
    );
}

describe("expired session", () => {
    beforeEach(() => {
        window.matchMedia = () => ({ matches: false });
        localStorage.clear();
        localStorage.setItem("token", "expired_token");
    });

    afterEach(() => {
        api.defaults.adapter = originalAdapter;
        act(() => {
            toast.remove();
        });
    });

    it("logs out and sends to login when the backend rejects the token", async () => {
        respondWith(401);

        renderProfile();

        expect(await screen.findByText("Login page")).toBeInTheDocument();
        expect(screen.getByText(/your session expired/i)).toBeInTheDocument();
        expect(localStorage.getItem("token")).toBeNull();
    });

    it("keeps the user logged in when a request fails for another reason", async () => {
        respondWith(500);

        renderProfile();

        expect(await screen.findByText("Profile page")).toBeInTheDocument();
        await act(async () => {});
        expect(screen.queryByText("Login page")).not.toBeInTheDocument();
        expect(localStorage.getItem("token")).toBe("expired_token");
    });

    it("keeps the user logged in when the backend says the record isn't theirs", async () => {
        respondWith(403);

        renderProfile();

        expect(await screen.findByText("Profile page")).toBeInTheDocument();
        await act(async () => {});
        expect(screen.queryByText("Login page")).not.toBeInTheDocument();
        expect(localStorage.getItem("token")).toBe("expired_token");
    });
});
