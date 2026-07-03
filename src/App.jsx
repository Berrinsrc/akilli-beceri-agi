import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Profile from "./pages/Profile";
import PublicProfile from "./pages/PublicProfile";
import CompanyProfile from "./pages/CompanyProfile";
import "./App.css";

function ProtectedRoute({ children, allowedRole }) {
  const { isLoggedIn, currentUser } = useAuth();
  if (!isLoggedIn) {
    return <Navigate to="/auth" replace />;
  }
  if (allowedRole && currentUser?.role !== allowedRole) {
    return <Navigate to="/" replace />;
  }
  return children;
}

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />

          {/* Bireysel — Kendi profili */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute allowedRole="bireysel">
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* Kurumsal — Kendi profili */}
          <Route
            path="/company-profile"
            element={
              <ProtectedRoute allowedRole="kurumsal">
                <CompanyProfile />
              </ProtectedRoute>
            }
          />

          {/* Başkasının profili (Salt okunur) */}
          <Route path="/user/:id" element={<PublicProfile />} />
          <Route path="/company/:id" element={<CompanyProfile />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
