import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act, within } from "@testing-library/react";
import toast, { Toaster } from "react-hot-toast";
import MyToast from "../components/toasts/MyToast";

function showToast(title) {
    toast.custom((t) => <MyToast id={t.id} title={title} message="Details" />);
}

describe("MyToast", () => {
    beforeEach(() => {
        window.matchMedia = () => ({ matches: false });
        vi.useFakeTimers();
        render(<Toaster />);
    });

    afterEach(() => {
        act(() => {
            toast.remove();
        });
        vi.useRealTimers();
    });

    it("stays on screen long enough to be read", () => {
        act(() => {
            showToast("First");
            showToast("Second");
        });

        act(() => {
            vi.advanceTimersByTime(1100);
        });
        act(() => {
            vi.advanceTimersByTime(1100);
        });

        expect(screen.getByText("First")).toBeInTheDocument();
        expect(screen.getByText("Second")).toBeInTheDocument();
    });

    it("closing one toast leaves the others open", () => {
        act(() => {
            showToast("First");
            showToast("Second");
        });

        const firstToast = screen.getByText("First").parentElement.parentElement;
        fireEvent.click(within(firstToast).getByRole("button", { name: "Close" }));

        act(() => {
            vi.advanceTimersByTime(1100);
        });

        expect(screen.queryByText("First")).not.toBeInTheDocument();
        expect(screen.getByText("Second")).toBeInTheDocument();
    });
});
