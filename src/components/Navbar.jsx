import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { useTheme } from "../context/ThemeContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=3")
      .then((response) => response.json())
      .then((data) => setPosts(data))
      .catch((error) => console.error("Error fetching nav posts:", error));
  }, []);

  function handleLogout() {
    logout();
    navigate("/");
  }

  const linkClass = ({ isActive }) => isActive ? "nav-link active" : "nav-link";

  return (
    <header className="site-header">
      <div className="nav-inner">
        <Link className="brand" to="/" aria-label="Mateo's Blog home">
          <span className="brand-mark">M</span>
          <span>Mateo's Blog</span>
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/posts" end className={linkClass}>Blog Posts</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
          <div className="post-nav">
            <label htmlFor="post-shortcuts">Individual Posts</label>
            <select
              id="post-shortcuts"
              value=""
              onChange={(event) => {
                if (event.target.value) navigate(`/posts/${event.target.value}`);
              }}
            >
              <option value="">Choose a post</option>
              {posts.map((post) => (
                <option key={post.id} value={post.id}>{post.title.charAt(0).toUpperCase() + post.title.slice(1)}</option>
              ))}
            </select>
          </div>
          <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>
            {theme === "light" ? "☾ Dark mode" : "☀ Light mode"}
          </button>
          {isLoggedIn ? (
            <div className="user-area">
              <span className="user-chip">Hi, {user.username}</span>
              <button className="nav-button" type="button" onClick={handleLogout}>Log out</button>
            </div>
          ) : (
            <NavLink to="/login" className="nav-button nav-button-primary">Log in</NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
