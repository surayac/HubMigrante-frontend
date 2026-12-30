import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import toast, { Toaster } from "react-hot-toast";
import EditProfileForm from "../components/EditProfileForm";
import { AuthProvider } from "../context/AuthContext";
import { updateMyUser } from "../services/UserService";

vi.mock("../services/UserService", () => ({
    updateMyUser: vi.fn(),
}));

const user = { id: 1, name: "Ana", email: "ana@test.com" };

describe("EditProfileForm", () => {
    let onSuccess;

    beforeEach(() => {
        window.matchMedia = () => ({ matches: false });
        localStorage.clear();
        localStorage.setItem("token", "old-token");
        updateMyUser.mockReset();
        onSuccess = vi.fn();
        render(
            <AuthProvider>
                <Toaster />
                <EditProfileForm user={user} onClose={() => {}} onSuccess={onSuccess} />
            </AuthProvider>
        );
    });

    afterEach(() => {
        act(() => {
            toast.remove();
        });
    });

    it("keeps the session when the email changes", async () => {
        updateMyUser.mockResolvedValue({ id: 1, name: "Ana", email: "new@test.com", token: "new-token" });

        fireEvent.change(screen.getByPlaceholderText("Email"), { target: { value: "new@test.com" } });
        fireEvent.click(screen.getByRole("button", { name: "Save" }));

        expect(await screen.findByText("Profile updated")).toBeInTheDocument();
        expect(localStorage.getItem("token")).toBe("new-token");
        expect(onSuccess).toHaveBeenCalledWith({ id: 1, name: "Ana", email: "new@test.com" });
    });

    it("leaves the token alone when the email stays the same", async () => {
        updateMyUser.mockResolvedValue({ id: 1, name: "Ana María", email: "ana@test.com" });

        fireEvent.click(screen.getByRole("button", { name: "Save" }));

        expect(await screen.findByText("Profile updated")).toBeInTheDocument();
        expect(localStorage.getItem("token")).toBe("old-token");
    });

    it("shows the reason the backend gives when saving fails", async () => {
        updateMyUser.mockRejectedValue({
            response: { status: 400, data: { errors: ["Password must be between 8 and 72 characters"] } },
        });

        fireEvent.click(screen.getByRole("button", { name: "Save" }));

        expect(await screen.findByText("Password must be between 8 and 72 characters")).toBeInTheDocument();
    });
});
