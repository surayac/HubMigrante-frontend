import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const linkClass =
  "text-ink font-medium text-sm md:text-base hover:text-brand transition-colors cursor-pointer";

const buttonClass =
  "bg-ink text-white font-medium text-sm md:text-base px-4 py-2 rounded-lg hover:bg-brand transition-colors cursor-pointer";

export default function NavBar() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="w-screen fixed top-0 left-0 bg-white border-b border-brand-soft z-50">
      <div className="flex items-center justify-between px-6 md:px-10 h-[50px]">

        <Link to="/" aria-label="HubMigrante home">
          <span className="font-display font-extrabold text-2xl md:text-[28px] tracking-tight text-ink">
            <span className="text-brand-mid">HUB</span>Migrante
          </span>
        </Link>

        <div className="flex items-center gap-4 md:gap-6">

          {!token && (
            <>
              <Link to="/login" className={linkClass}>
                Log in
              </Link>

              <Link to="/register" className={buttonClass}>
                Create account
              </Link>
            </>
          )}

          {token && (
            <>
              <Link to="/profile" className={linkClass}>
                My profile
              </Link>

              <button onClick={handleLogout} className={buttonClass}>
                Log out
              </button>
            </>
          )}

        </div>
      </div>
    </nav>
  );
}
