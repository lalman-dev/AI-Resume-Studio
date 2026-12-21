import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import Loader from "../components/Loader";
import Login from "./Login";
const Layout = () => {
  const { user, loading } = useSelector((s: RootState) => s.auth);
  if (loading) return <Loader />;
  return user ? (
    <div className="min-h-screen">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  ) : (
    <Login />
  );
};
export default Layout;
