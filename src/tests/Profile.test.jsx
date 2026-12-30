import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Profile from "../pages/Profile";
import { AuthProvider } from "../context/AuthContext";
import api from "../services/ApiUser";

const originalAdapter = api.defaults.adapter;

function backend({ failUserRequests }) {
    let failuresLeft = failUserRequests;
    api.defaults.adapter = (config) => {
        if (config.url.endsWith("/users/me")) {
            if (failuresLeft > 0) {
                failuresLeft -= 1;
                return Promise.reject(Object.assign(new Error("Status 500"), {
                    config,
                    response: { status: 500, config, data: {} },
                }));
            }
            return Promise.resolve({ status: 200, config, headers: {}, data: { id: 1, name: "Ana", email: "ana@test.com" } });
        }
        return Promise.resolve({ status: 200, config, headers: {}, data: [] });
    };
}

function renderProfile() {
    return render(
        <AuthProvider>
            <MemoryRouter>
                <Profile />
            </MemoryRouter>
        </AuthProvider>
    );
}

describe("Profile", () => {
    beforeEach(() => {
        localStorage.clear();
        localStorage.setItem("token", "valid-token");
    });

    afterEach(() => {
        api.defaults.adapter = originalAdapter;
    });

    it("says so when the profile can't be loaded instead of greeting a blank user", async () => {
        backend({ failUserRequests: 1 });

        renderProfile();

        expect(await screen.findByText(/couldn't load your profile/i)).toBeInTheDocument();
        expect(screen.queryByText(/welcome back, user/i)).not.toBeInTheDocument();
    });

    it("loads the profile when trying again works", async () => {
        backend({ failUserRequests: 1 });

        renderProfile();
        fireEvent.click(await screen.findByRole("button", { name: "Try again" }));

        expect(await screen.findByText("Welcome back, Ana!")).toBeInTheDocument();
    });
});
