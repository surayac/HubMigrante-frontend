import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import toast, { Toaster } from "react-hot-toast";
import DeleteAccountButton from "../components/buttons/DeleteAccountButton";
import { AuthProvider } from "../context/AuthContext";
import { deleteMyUser } from "../services/UserService";

vi.mock("../services/UserService", () => ({
    deleteMyUser: vi.fn(),
}));

describe("DeleteAccountButton", () => {
    beforeEach(() => {
        window.matchMedia = () => ({ matches: false });
        vi.useFakeTimers();
        render(
            <AuthProvider>
                <Toaster />
                <DeleteAccountButton />
            </AuthProvider>
        );
    });

    afterEach(() => {
        act(() => {
            toast.remove();
        });
        vi.useRealTimers();
    });

    it("keeps the confirmation open until the user answers", () => {
        fireEvent.click(screen.getByRole("button", { name: "Delete Account" }));

        act(() => {
            vi.advanceTimersByTime(30000);
        });
        act(() => {
            vi.advanceTimersByTime(1100);
        });

        expect(screen.getByText("Are you sure you want to delete your account?")).toBeInTheDocument();
        expect(deleteMyUser).not.toHaveBeenCalled();
    });

    it("closes the confirmation without deleting when cancelled", () => {
        fireEvent.click(screen.getByRole("button", { name: "Delete Account" }));
        fireEvent.click(screen.getByRole("button", { name: "Cancel" }));

        act(() => {
            vi.advanceTimersByTime(1100);
        });

        expect(screen.queryByText("Are you sure you want to delete your account?")).not.toBeInTheDocument();
        expect(deleteMyUser).not.toHaveBeenCalled();
    });
});
