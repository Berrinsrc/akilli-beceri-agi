import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

function Auth() {
  const [activeTab, setActiveTab] = useState("login");
  const [accountType, setAccountType] = useState("bireysel");
  const [formData, setFormData] = useState({
    name: "",
    birthDate: "",
    education: "",
    companyName: "",
    sector: "",
    headquarters: "",
    email: "",
    password: "",
  });
  const [username, setUsername] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === "email") {
      const localPart = value.split("@")[0];
      setUsername(localPart || "");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (activeTab === "register") {
      if (accountType === "bireysel") {
        login({
          role: "bireysel",
          name: formData.name || "Kullanıcı",
          username: username,
          birthDate: formData.birthDate,
          education: formData.education,
          email: formData.email,
          initials: formData.name
            ? formData.name
                .split(" ")
                .map((w) => w[0])
                .join("")
                .toUpperCase()
                .slice(0, 2)
            : "KU",
        });
      } else {
        login({
          role: "kurumsal",
          name: formData.companyName || "Şirket",
          companyName: formData.companyName,
          sector: formData.sector,
          headquarters: formData.headquarters,
          username: username,
          email: formData.email,
          initials: formData.companyName
            ? formData.companyName.slice(0, 2).toUpperCase()
            : "ŞR",
        });
      }
    } else {
      const localPart = formData.email.split("@")[0] || "Kullanıcı";
      login({
        role: "bireysel",
        name: localPart,
        username: localPart,
        email: formData.email,
        birthDate: "",
        education: "",
        initials: localPart.slice(0, 2).toUpperCase(),
      });
    }

    navigate("/");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* ---- Giriş / Kayıt Sekmeleri ---- */}
        <div className="auth-tabs">
          <button
            className={`auth-tab ${activeTab === "login" ? "auth-tab--active" : ""}`}
            type="button"
            onClick={() => setActiveTab("login")}
          >
            Giriş Yap
          </button>
          <button
            className={`auth-tab ${activeTab === "register" ? "auth-tab--active" : ""}`}
            type="button"
            onClick={() => setActiveTab("register")}
          >
            Kayıt Ol
          </button>
        </div>

        {/* ---- Form ---- */}
        <form className="auth-form" onSubmit={handleSubmit}>
          {/* Hesap Tipi Toggle — Sadece Kayıt sekmesinde */}
          {activeTab === "register" && (
            <>
              <div className="auth-type-toggle">
                <button
                  className={`auth-type-btn ${accountType === "bireysel" ? "auth-type-btn--active" : ""}`}
                  type="button"
                  onClick={() => setAccountType("bireysel")}
                >
                  👤 Bireysel Hesap
                </button>
                <button
                  className={`auth-type-btn ${accountType === "kurumsal" ? "auth-type-btn--active" : ""}`}
                  type="button"
                  onClick={() => setAccountType("kurumsal")}
                >
                  🏢 Kurumsal Hesap
                </button>
              </div>

              {/* Bireysel Alanlar */}
              {accountType === "bireysel" && (
                <>
                  <div className="auth-field">
                    <label className="auth-label" htmlFor="auth-name">İsim Soyisim</label>
                    <input className="auth-input" id="auth-name" name="name" type="text" placeholder="Adınız Soyadınız" value={formData.name} onChange={handleChange} required />
                  </div>
                  <div className="auth-field">
                    <label className="auth-label" htmlFor="auth-birthdate">Doğum Tarihi</label>
                    <input className="auth-input" id="auth-birthdate" name="birthDate" type="date" value={formData.birthDate} onChange={handleChange} required />
                  </div>
                  <div className="auth-field">
                    <label className="auth-label" htmlFor="auth-education">Eğitim Bilgisi</label>
                    <input className="auth-input" id="auth-education" name="education" type="text" placeholder="Üniversite - Bölüm (Sınıf)" value={formData.education} onChange={handleChange} />
                  </div>
                </>
              )}

              {/* Kurumsal Alanlar */}
              {accountType === "kurumsal" && (
                <>
                  <div className="auth-field">
                    <label className="auth-label" htmlFor="auth-company">Şirket Adı</label>
                    <input className="auth-input" id="auth-company" name="companyName" type="text" placeholder="Şirket veya kuruluş adı" value={formData.companyName} onChange={handleChange} required />
                  </div>
                  <div className="auth-field">
                    <label className="auth-label" htmlFor="auth-sector">Sektör</label>
                    <input className="auth-input" id="auth-sector" name="sector" type="text" placeholder="Savunma Sanayii, Teknoloji, vb." value={formData.sector} onChange={handleChange} />
                  </div>
                  <div className="auth-field">
                    <label className="auth-label" htmlFor="auth-hq">Şirket Merkezi</label>
                    <input className="auth-input" id="auth-hq" name="headquarters" type="text" placeholder="Şehir" value={formData.headquarters} onChange={handleChange} />
                  </div>
                </>
              )}
            </>
          )}

          <div className="auth-field">
            <label className="auth-label" htmlFor="auth-email">E-posta</label>
            <input className="auth-input" id="auth-email" name="email" type="email" placeholder="ornek@mail.com" value={formData.email} onChange={handleChange} required />
          </div>

          {activeTab === "register" && username && (
            <p className="auth-username-hint">
              Kullanıcı adınız <strong>@{username}</strong> olarak belirlenecektir
            </p>
          )}

          <div className="auth-field">
            <label className="auth-label" htmlFor="auth-password">Şifre</label>
            <input className="auth-input" id="auth-password" name="password" type="password" placeholder="••••••••" value={formData.password} onChange={handleChange} required />
          </div>

          <button className="auth-submit" type="submit">
            {activeTab === "login" ? "Giriş Yap" : "Hesap Oluştur"}
          </button>
        </form>

        <p className="auth-footer">
          {activeTab === "login" ? (
            <>Hesabınız yok mu?{" "}<span className="auth-link" onClick={() => setActiveTab("register")}>Kayıt Ol</span></>
          ) : (
            <>Zaten hesabınız var mı?{" "}<span className="auth-link" onClick={() => setActiveTab("login")}>Giriş Yap</span></>
          )}
        </p>
      </div>
    </div>
  );
}

export default Auth;
