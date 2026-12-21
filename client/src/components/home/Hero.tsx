import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X, Sparkles } from "lucide-react";
import { useAppSelector } from "../../app/hooks";

const Brand = () => (
  <Link to="/" className="brand-lockup" aria-label="Resume Studio home">
    <span className="brand-mark">R.</span>
    <span>
      resume studio<span className="brand-sub">career, composed</span>
    </span>
  </Link>
);

const Hero = () => {
  const { user } = useAppSelector((state) => state.auth);
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { label: "The approach", href: "#approach" },
    { label: "Capabilities", href: "#feature" },
    { label: "Stories", href: "#testimonial" },
  ];
  return (
    <main className="site-shell">
      <nav className="site-nav">
        <Brand />
        <div className="nav-links">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          {user ? (
            <Link className="button-primary" to="/app">
              Open workspace <ArrowUpRight size={14} />
            </Link>
          ) : (
            <>
              <Link className="button-secondary" to="/app?state=login">
                Sign in
              </Link>
              <Link className="button-primary" to="/app?state=register">
                Start building <ArrowUpRight size={14} />
              </Link>
            </>
          )}
        </div>
        <button
          className="mobile-menu"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mobile-nav-panel"
            style={{
              padding: "22px",
              background: "#fffefa",
              display: "grid",
              gap: 18,
            }}
          >
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>
                {l.label}
              </a>
            ))}
            <Link to="/app?state=register" className="button-primary">
              Start building
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
      <section className="hero-editorial">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="eyebrow">A more considered way to move forward</div>
          <h1>
            Your next chapter deserves a <em>better introduction.</em>
          </h1>
          <p>
            Build a resume that feels unmistakably yours. Thoughtful design,
            clear storytelling and practical AI guidance—working together to
            help your experience speak for itself.
          </p>
          <div className="hero-ctas">
            <Link
              to={user ? "/app" : "/app?state=register"}
              className="button-primary"
            >
              Create your resume <ArrowUpRight size={15} />
            </Link>
            <a href="#feature" className="button-secondary">
              Explore the studio
            </a>
          </div>
          <div className="hero-footnote">
            <div className="avatar-stack">
              <span>JD</span>
              <span>MK</span>
              <span>AR</span>
              <span>+</span>
            </div>
            <span>Made for people with somewhere to go.</span>
          </div>
        </motion.div>
        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="art-orbit" />
          <div className="resume-sheet">
            <div className="sheet-name">Alex Morgan</div>
            <div className="sheet-role">Product designer · London, UK</div>
            <div className="sheet-rule" />
            <div className="sheet-columns">
              <div>
                <p className="sheet-label">Profile</p>
                <div className="sheet-lines">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <div className="sheet-rule" />
                <p className="sheet-label">Experience</p>
                <div className="sheet-lines">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <div className="sheet-rule" />
                <p className="sheet-label">Selected work</p>
                <div className="sheet-lines">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
              <div>
                <p className="sheet-label">Expertise</p>
                <div className="sheet-lines">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <div className="sheet-rule" />
                <p className="sheet-label">Education</p>
                <div className="sheet-lines">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="sheet-rule" />
                <p className="sheet-label">Contact</p>
                <div className="sheet-lines">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            </div>
          </div>
          <div className="floating-note note-score">
            <strong>
              92<span style={{ fontSize: 12 }}>/100</span>
            </strong>
            <span>Resume clarity score</span>
          </div>
          <div className="floating-note note-ai">
            <b>
              <Sparkles size={15} />
            </b>
            <div>
              <strong style={{ fontSize: 13, fontFamily: "Manrope" }}>
                A stronger story
              </strong>
              <span>AI suggestions, in context</span>
            </div>
          </div>
        </motion.div>
        <span className="hero-index">01 — THE STUDIO</span>
      </section>
      <div className="trust-strip">
        <span>Designed with intention</span>
        <span>ATS-aware structure</span>
        <span>AI, with a human point of view</span>
        <span>Yours to refine</span>
      </div>
    </main>
  );
};
export default Hero;
