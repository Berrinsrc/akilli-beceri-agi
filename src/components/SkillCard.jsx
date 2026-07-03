import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./SkillCard.css";

function SkillCard({ name, title, tags, initials, userId }) {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [showAlert, setShowAlert] = useState(false);

  const handleConsult = () => {
    if (!isLoggedIn) {
      setShowAlert(true);
      setTimeout(() => {
        setShowAlert(false);
        navigate("/auth");
      }, 2000);
      return;
    }
    /* Giriş yapılmışsa — ileride gerçek danışmanlık akışı buraya gelecek */
  };

  return (
    <div className="skill-card">
      <Link to={`/user/${userId || "1"}`} className="skill-card-link">
        <div className="skill-card-header">
          <div className="skill-card-avatar">{initials}</div>
          <div className="skill-card-info">
            <p className="skill-card-name">{name}</p>
            <p className="skill-card-title">{title}</p>
          </div>
        </div>
      </Link>

      <div className="skill-card-tags">
        {tags.map((tag) => (
          <span className="skill-tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>

      <button className="skill-card-cta" type="button" onClick={handleConsult}>
        Danışmanlık Al
      </button>

      {showAlert && (
        <div className="skill-card-alert">
          <span className="skill-card-alert-icon">🔒</span>
          Bu işlemi gerçekleştirmek için lütfen önce giriş yapın veya kayıt olun.
        </div>
      )}
    </div>
  );
}

export default SkillCard;
