import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { onSessionExpired } from "../services/ApiUser";
import MyToast from "../components/toasts/MyToast";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(() => localStorage.getItem("token"));

    const login = (jwt) => {
        localStorage.setItem("token", jwt);
        setToken(jwt);
    };

    const logout = () => {
        localStorage.removeItem("token");
        setToken(null);
    };

    useEffect(() => {
        onSessionExpired(() => {
            logout();
            toast.custom(
                (t) => (
                    <MyToast
                        id={t.id}
                        title="Session expired"
                        message="Your session expired. Please log in again."
                        type="error"
                    />
                ),
                { id: "session-expired" }
            );
        });

        return () => onSessionExpired(() => {});
    }, []);

    return (
        <AuthContext.Provider value={{ token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
