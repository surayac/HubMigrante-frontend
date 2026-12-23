import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import Hero from "../components/sections/Hero";
import { AuthProvider } from "../context/AuthContext";

function renderHero() {
    return render(
        <AuthProvider>
            <MemoryRouter initialEntries={["/"]}>
                <Routes>
                    <Route path="/" element={<Hero />} />
                    <Route path="/register" element={<p>Register page</p>} />
                    <Route path="/simulation" element={<p>Simulator page</p>} />
                </Routes>
            </MemoryRouter>
        </AuthProvider>
    );
}

describe("Hero", () => {
    beforeEach(() => {
        localStorage.clear();
    });

    it("shows the helping hand headline and the three photos", () => {
        renderHero();

        expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
            "Bureaucracy is easier with a helping hand."
        );
        expect(screen.getAllByRole("img")).toHaveLength(3);
    });

    it("sends visitors to create an account", () => {
        renderHero();

        fireEvent.click(screen.getByRole("button", { name: "Start my plan" }));

        expect(screen.getByText("Register page")).toBeInTheDocument();
    });

    it("sends logged-in users straight to the simulator", () => {
        localStorage.setItem("token", "valid_token");
        renderHero();

        fireEvent.click(screen.getByRole("button", { name: "Start my plan" }));

        expect(screen.getByText("Simulator page")).toBeInTheDocument();
    });
});

describe("Hero doors and preview", () => {
    beforeEach(() => {
        localStorage.clear();
    });

    it("opens the simulator path from the visa door", () => {
        renderHero();

        fireEvent.click(screen.getByRole("button", { name: /not sure which visa/i }));

        expect(screen.getByText("Register page")).toBeInTheDocument();
    });

    it("marks the other two doors as coming soon and not clickable", () => {
        renderHero();

        expect(screen.getAllByText("Coming soon")).toHaveLength(2);
        expect(screen.getByText("Already know your visa?").closest("button, a")).toBeNull();
        expect(screen.getByText("Just arrived in Spain?").closest("button, a")).toBeNull();
    });

    it("labels the checklist as a preview", () => {
        renderHero();

        const preview = screen.getByRole("region", { name: "Your next steps" });
        expect(preview).toHaveTextContent("Preview");
        expect(preview).toHaveTextContent("Proof of income");
    });
});
