import { Link } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";

const features = [
  {
    icon: "✎",
    title: "Read the latest posts",
    text: "Browse blog posts pulled live from an API, each with its own page, author details and comments."
  },
  {
    icon: "☁",
    title: "Join the conversation",
    text: "Log in to leave a comment. Your username is attached automatically, so you can jump straight in."
  },
  {
    icon: "☾",
    title: "Light and dark mode",
    text: "Switch themes any time. The blog remembers your choice and works on desktop and mobile."
  }
];

export default function HomePage() {
  const { user, isLoggedIn } = useAuth();

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-inner">
          <span className="eyebrow">WELCOME TO MATEO'S BLOG</span>
          <h1>
            Notes, ideas, discussion. <span className="hero-highlight">learning by building</span>
          </h1>
          <p className="hero-text">
            {isLoggedIn
              ? `Good to see you, ${user.username}. Pick up where you left off, read a post, or add to the discussion.`
              : "A place for thoughts on programming, web development, and the projects I'm working on. Read the posts, then log in to share what you think."}
          </p>
          <div className="button-row">
            <Link className="button button-primary button-large" to="/posts">Explore Blog</Link>
            {!isLoggedIn && (
              <Link className="button button-secondary button-large" to="/login">Log in</Link>
            )}
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-card hero-card-one">
            <span className="hero-card-tag">BLOG POST</span>
            <div className="hero-line hero-line-long"></div>
            <div className="hero-line"></div>
            <div className="hero-line hero-line-short"></div>
          </div>
          <div className="hero-card hero-card-two">
            <div className="hero-avatar">M</div>
            <div>
              <div className="hero-line hero-line-short"></div>
              <div className="hero-line"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="section-heading centered">
          <span className="eyebrow">WHAT YOU'LL FIND HERE</span>
          <h2>Everything in one simple blog</h2>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <div className="feature-icon" aria-hidden="true">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      {!isLoggedIn && (
        <section className="home-section">
          <div className="cta-band">
            <div>
              <h2>Ready to join in?</h2>
              <p>Log in to comment on posts, or keep exploring as a guest.</p>
            </div>
            <Link className="button button-light button-large" to="/login">Log in</Link>
          </div>
        </section>
      )}
    </div>
  );
}
