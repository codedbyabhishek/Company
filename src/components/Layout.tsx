import { NavLink } from "react-router-dom";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="page-shell">
      <header className="hero">
        <nav className="nav">
          <div className="nav__brand">
            <span className="nav__mark">Innovara</span>
            <small>Perpetually Adaptive Enterprise</small>
          </div>
          <div className="nav__links">
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/services">Services</NavLink>
            <NavLink to="/industries">Industries</NavLink>
            <NavLink to="/products">Products</NavLink>
            <NavLink to="/research">Research</NavLink>
            <NavLink to="/insights">Insights</NavLink>
            <NavLink to="/careers">Careers</NavLink>
            <NavLink to="/newsroom">Newsroom</NavLink>
            <NavLink to="/investors">Investors</NavLink>
            <NavLink to="/who-we-are">Who We Are</NavLink>
            <NavLink to="/legal">Legal</NavLink>
            <NavLink to="/contact" className="btn btn--ghost">
              Contact
            </NavLink>
          </div>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="footer">
        <p>© 2026 Innovara. Trusted advisor for purpose-led technology.</p>
        <div className="footer__links">
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="#">Terms</a>
          <a href="#">Privacy</a>
        </div>
      </footer>
    </div>
  );
}
