import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function SiteHeader() {
    const { state, logout } = useAuth();

    return (
        <header>
            <h1>Blog App</h1>

            <nav>
                <Link to="/">Home</Link>{" | "}
                <Link to="/posts">Blog</Link>{" | "}
                <Link to="/about">About</Link>{" | "}
                <Link to="/admin/posts/new">Admin</Link>

                {" | "}

                {state.isAuthenticated ? (
                    <>
                        <span>Xin chào, {state.user?.name}</span>

                        {" | "}

                        <button onClick={logout}>
                            Logout
                        </button>
                    </>
                ) : (
                    <Link to="/login">Login</Link>
                )}
            </nav>
        </header>
    );
}