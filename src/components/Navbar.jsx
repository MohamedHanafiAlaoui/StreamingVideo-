import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLocation } from "react-router-dom";
import "../components/css/NavBar.css";

export default function NavBar() {
    const { currentUser, logout } = useAuth();
    const location = useLocation();

    const hideNavbar = ["/login", "/signup"].includes(location.pathname);
    if (hideNavbar) return null;

    return (
        <nav className="navbar">
            <Link className="logo" to="/">
                NETFLEX
            </Link>

            {currentUser && (
                <div>
                    <Link className="nav" to="/">
                        Home
                    </Link>

                    <Link className="nav" to="/mylist">
                        My List
                    </Link>

                    <button className="Logout" onClick={logout}>
                        Logout
                    </button>
                </div>
            )}

            {!currentUser && (
                <div>
                    <Link className="nav" to="/login">
                        Login
                    </Link>

                    <Link className="nav" to="/signup">
                        Signup
                    </Link>
                </div>
            )}
        </nav>
    );
}
