import "./footer.css";
import { Link } from "react-router-dom";
const Footer = () => (
  <footer id="contact" className="site-footer">
    <div className="footer-inner">
      <div>
        <div className="brand-lockup" style={{ color: "#f4f2ec" }}>
          <span
            className="brand-mark"
            style={{ background: "#d6e2a7", color: "#294b3b" }}
          >
            R.
          </span>
          <span>
            resume studio
            <span
              className="brand-sub"
              style={{ color: "rgba(244,242,236,.45)" }}
            >
              career, composed
            </span>
          </span>
        </div>
        <p>
          A thoughtful workspace for presenting your experience with clarity,
          confidence and care.
        </p>
      </div>
      <div className="footer-links">
        <Link to="/">Home</Link>
        <a href="#feature">Capabilities</a>
        <a href="#testimonial">Stories</a>
        <Link to="/app?state=register">Get started</Link>
      </div>
    </div>
    <div className="footer-bottom">
      <span className="footer-copyright">
        © {new Date().getFullYear()} AI Resume Studio. All rights reserved.
      </span>
      <span className="footer-credit">
        Made with <span className="footer-tech">React</span>,{" "}
        <span className="footer-tech">TypeScript</span> &amp;{" "}
        <span className="footer-tech">Node.js</span> by{" "}
        <a href="https://lalman.dev" target="_blank" rel="noreferrer">
          Lalman
        </a>
      </span>
    </div>
  </footer>
);
export default Footer;
