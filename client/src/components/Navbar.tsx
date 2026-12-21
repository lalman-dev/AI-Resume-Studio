import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { logout } from "../app/features/authSlice";
import { LogOut } from "lucide-react";
const Navbar = () => {
  const { user } = useAppSelector((s) => s.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const logoutUser = () => {
    dispatch(logout());
    navigate("/");
  };
  const initials = (user?.name || "U")
    .split(" ")
    .map((s) => s[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <header className="app-nav">
      <nav className="app-nav-inner" aria-label="App navigation">
        <Link to="/" className="brand-lockup">
          <span className="brand-mark">R.</span>
          <span>
            resume studio<span className="brand-sub">career, composed</span>
          </span>
        </Link>
        <div className="app-nav-user">
          <span>
            Workspace /{" "}
            <strong style={{ color: "var(--ink)" }}>My documents</strong>
          </span>
          <span className="app-nav-avatar">{initials}</span>
          <button className="app-logout" onClick={logoutUser}>
            <LogOut size={13} /> Sign out
          </button>
        </div>
      </nav>
    </header>
  );
};
export default Navbar;
