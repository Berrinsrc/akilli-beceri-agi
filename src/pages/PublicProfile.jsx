import { Link } from "react-router-dom";
import "./PublicProfile.css";

const MOCK_USER = {
  name: "Kaan Yılmaz",
  username: "@kaanyilmaz",
  initials: "KY",
  title: "Gömülü Sistemler Geliştiricisi",
  bio: "STM32 tabanlı gömülü sistem tasarımı ve düşük seviye register programlama konularında uzmanlaşmış bir mühendis.",
  skills: ["C", "STM32", "Register Programlama"],
  services: [
    {
      id: 1,
      title: "STM32 ile Sensör Entegrasyonu Danışmanlığı",
      description: "I2C/SPI protokolleriyle sensör haberleşmesi ve veri okuma üzerine birebir danışmanlık.",
    },
    {
      id: 2,
      title: "Register Seviyesinde Programlama Eğitimi",
      description: "HAL kütüphanesi kullanmadan, doğrudan register'lar üzerinden mikrodenetleyici programlama eğitimi.",
    },
  ],
};

function PublicProfile() {
  return (
    <div className="pub-profile-page">
      <Link to="/" className="pub-back-link">← Ana Sayfaya Dön</Link>

      {/* ---- Kapak ---- */}
      <div className="pub-cover">
        <div className="pub-cover-bg" />
      </div>

      {/* ---- Avatar ---- */}
      <div className="pub-avatar-section">
        <div className="pub-avatar">{MOCK_USER.initials}</div>
      </div>

      {/* ---- Başlık ---- */}
      <div className="pub-header">
        <h1 className="pub-name">{MOCK_USER.name}</h1>
        <p className="pub-username">{MOCK_USER.username}</p>
        <p className="pub-title">{MOCK_USER.title}</p>
      </div>

      {/* ---- Aksiyon Butonları ---- */}
      <div className="pub-actions">
        <button className="pub-action-btn pub-action-btn--primary" type="button">
          ✉ Mesaj Gönder
        </button>
        <button className="pub-action-btn pub-action-btn--secondary" type="button">
          📋 Danışmanlık Talep Et
        </button>
      </div>

      {/* ---- Bio ---- */}
      {MOCK_USER.bio && (
        <div className="pub-card pub-bio-card">
          <h2 className="pub-section-heading">Hakkında</h2>
          <p className="pub-bio-text">{MOCK_USER.bio}</p>
        </div>
      )}

      {/* ---- İki Sütun ---- */}
      <div className="pub-body">
        <aside className="pub-sidebar">
          <div className="pub-card">
            <h2 className="pub-section-heading">Yetenekler</h2>
            <div className="pub-skills">
              {MOCK_USER.skills.map((skill) => (
                <span className="pub-skill-pill" key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        </aside>

        <main className="pub-main">
          <h2 className="pub-section-heading">Verilen Hizmetler</h2>
          <div className="pub-services">
            {MOCK_USER.services.map((svc) => (
              <div className="pub-card pub-service-card" key={svc.id}>
                <h3 className="pub-service-title">{svc.title}</h3>
                <p className="pub-service-desc">{svc.description}</p>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default PublicProfile;
