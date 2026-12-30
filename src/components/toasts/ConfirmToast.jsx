import React from "react";
import toast from "react-hot-toast";

export default function ConfirmToast({ id, message, onConfirm }) {
    return (
        <section className="max-w-sm w-full bg-white shadow-lg rounded-lg pointer-events-auto flex flex-col ring-1 ring-black ring-opacity-5 p-3">            <p className="font-semibold text-gray-900 mb-2">{message}</p>

            <div className="flex justify-center gap-3">
                <button
                    onClick={() => toast.dismiss(id)}
                    className="px-3 py-1 rounded-md bg-white text-ink border-2 border-ink hover:bg-brand-pale cursor-pointer"
                >
                    Cancel
                </button>

                <button
                    onClick={() => {
                        toast.dismiss(id);
                        onConfirm();
                    }}
                    className="px-3 py-1 rounded-md bg-red-600 text-white hover:bg-red-700 cursor-pointer"
                >
                    Delete
                </button>
            </div>
        </section>
    );
}
