import "./App.css";
import { Link, Route, Routes } from "react-router";
import Navbar from "./components/Navbar.jsx";
import BlogPostsPage from "./pages/BlogPostsPage.jsx";
import IndividualPostPage from "./pages/IndividualPostPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/posts" element={<BlogPostsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/posts/:postId" element={<IndividualPostPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={
            <div className="page-container empty-state">
              <h1>Page not found</h1>
              <p>The page you are looking for could not be found.</p>
              <Link className="button button-primary" to="/">Return home</Link>
            </div>
          } />
        </Routes>
      </main>
      <footer className="site-footer">
        <p>© 2026 Mateo's Blog</p>
        <p>Built with React</p>
      </footer>
    </div>
  );
}
