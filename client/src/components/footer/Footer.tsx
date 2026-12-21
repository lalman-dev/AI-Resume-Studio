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
      © {new Date().getFullYear()} Resume Studio. Built for the next chapter.
    </div>
  </footer>
);
export default Footer;
