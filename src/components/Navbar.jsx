import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import SearchBar from "./SearchBar";
import "./Navbar.css";

function Navbar() {
  const { isLoggedIn, currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const profilePath =
    currentUser?.role === "kurumsal" ? "/company-profile" : "/profile";

  return (
    <nav className="navbar">
      {/* Sol — Logo */}
      <Link to="/" className="navbar-brand">
        <div className="navbar-brand-icon">⚡</div>
        Akıllı Beceri&nbsp;<span>Ağı</span>
      </Link>

      {/* Orta — Arama */}
      <SearchBar />

      {/* Sağ — Koşullu */}
      <div className="navbar-actions">
        {isLoggedIn ? (
          <>
            <Link to={profilePath} className="navbar-profile">
              <span className="navbar-profile-name">{currentUser?.name}</span>
              <div className="navbar-avatar">{currentUser?.initials}</div>
            </Link>
            <button
              className="navbar-logout-btn"
              type="button"
              onClick={handleLogout}
            >
              Çıkış
            </button>
          </>
        ) : (
          <Link to="/auth" className="navbar-auth-link">
            Giriş Yap / Kayıt Ol
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
