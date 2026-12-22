import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import NavBar from "../components/NavBar";
import { AuthProvider } from "../context/AuthContext";

function renderNavBar() {
    return render(
        <AuthProvider>
            <MemoryRouter>
                <NavBar />
            </MemoryRouter>
        </AuthProvider>
    );
}

describe("NavBar", () => {
    beforeEach(() => {
        localStorage.clear();
    });

    it("offers log in and sign up to visitors", () => {
        renderNavBar();

        expect(screen.getByRole("link", { name: "Log in" })).toHaveAttribute("href", "/login");
        expect(screen.getByRole("link", { name: "Create account" })).toHaveAttribute("href", "/register");
        expect(screen.queryByRole("button", { name: "Log out" })).not.toBeInTheDocument();
    });

    it("shows the profile and logs out a logged-in user", () => {
        localStorage.setItem("token", "valid_token");
        renderNavBar();

        expect(screen.getByRole("link", { name: "My profile" })).toHaveAttribute("href", "/profile");

        fireEvent.click(screen.getByRole("button", { name: "Log out" }));

        expect(localStorage.getItem("token")).toBeNull();
        expect(screen.getByRole("link", { name: "Log in" })).toBeInTheDocument();
    });
});
