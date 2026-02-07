import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import "../pages/css/Signup.css";

export default function Signup() {
    const { signup } = useAuth();
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSignup = (e) => {
        e.preventDefault();

        try {
            signup(username, email, password);
            navigate("/");
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="signup-container">
            <div className="signup-box">
                <h1 className="signup-title">Créer un compte</h1>

                {error && <p className="signup-error">{error}</p>}

                <form onSubmit={handleSignup} className="signup-form">
                    <input
                        type="text"
                        placeholder="Nom d'utilisateur"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="signup-input"
                    />

                    <input
                        type="email"
                        placeholder="E-mail"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="signup-input"
                    />

                    <input
                        type="password"
                        placeholder="Mot de passe"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="signup-input"
                    />

                    <button type="submit" className="signup-btn">
                        Créer un compte
                    </button>
                </form>

                <p className="signup-login">
                    Vous avez déjà un compte
                    <Link to="/login" className="signup-link">
                        Se connecter
                    </Link>
                </p>
            </div>
        </div>
    );
}
