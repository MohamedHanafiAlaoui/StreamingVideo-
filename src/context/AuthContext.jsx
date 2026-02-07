import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [users, setUsers] = useLocalStorage("users", []);
    const [currentUser, setCurrentUser] = useLocalStorage("currentUser", null);

    const signup = (username, email, password) => {
        const exists = users.find((u) => u.email === email);
        if (exists) throw new Error("Cet email est déjà utilisé");

        const newUser = {
            id: Date.now(),
            username,
            email,
            password,
        };

        setUsers([...users, newUser]);
        setCurrentUser(newUser);
    };

    const login = (email, password) => {
        const user = users.find(
            (u) => u.email === email && u.password === password
        );

        if (!user) throw new Error("Informations incorrectes");

        setCurrentUser(user);
    };

    const logout = () => setCurrentUser(null);

    return (
        <AuthContext.Provider
            value={{
                users,
                currentUser,
                setCurrentUser,
                signup,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
