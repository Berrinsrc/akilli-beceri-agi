import { Link } from "react-router-dom";
import "./CompanyProfile.css";

const MOCK_COMPANY = {
  name: "ASELSANNET",
  initials: "AS",
  sector: "Savunma Sanayii & Haberleşme",
  headquarters: "Ankara",
  about:
    "Türkiye'nin lider savunma sanayii ve haberleşme teknolojileri şirketi. Yapay zeka, gömülü sistem ve siber güvenlik alanlarında yenilikçi projeler geliştirmektedir.",
  openPositions: [
    {
      id: 1,
      title: "Yapay Zeka ve Görüntü İşleme Stajyeri",
      detail:
        "YOLO mimarilerine hakim, radyolojik veri ön işleme yapabilecek ekip arkadaşı arıyoruz.",
      tags: ["Python", "YOLO", "OpenCV"],
    },
    {
      id: 2,
      title: "Gömülü Yazılım Mühendisi",
      detail:
        "STM32 ve ARM tabanlı mikrodenetleyicilerde düşük seviye yazılım geliştirme yapacak deneyimli mühendis aranıyor.",
      tags: ["C", "STM32", "RTOS"],
    },
  ],
};

function CompanyProfile() {
  return (
    <div className="company-page">
      <Link to="/" className="company-back-link">← Ana Sayfaya Dön</Link>

      {/* ---- Kapak ---- */}
      <div className="company-cover">
        <div className="company-cover-bg" />
      </div>

      {/* ---- Logo ---- */}
      <div className="company-logo-section">
        <div className="company-logo">{MOCK_COMPANY.initials}</div>
      </div>

      {/* ---- Başlık ---- */}
      <div className="company-header">
        <h1 className="company-name">{MOCK_COMPANY.name}</h1>
        <div className="company-meta">
          <span className="company-meta-item">🏭 {MOCK_COMPANY.sector}</span>
          <span className="company-meta-item">📍 {MOCK_COMPANY.headquarters}</span>
        </div>
      </div>

      {/* ---- Hakkında ---- */}
      <div className="company-card company-about">
        <h2 className="company-section-heading">Hakkımızda</h2>
        <p className="company-about-text">{MOCK_COMPANY.about}</p>
      </div>

      {/* ---- Açık İlanlar ---- */}
      <div className="company-positions">
        <h2 className="company-section-heading">Açık İlanlar</h2>
        <div className="company-positions-grid">
          {MOCK_COMPANY.openPositions.map((pos) => (
            <div className="company-card company-position-card" key={pos.id}>
              <h3 className="company-position-title">{pos.title}</h3>
              <p className="company-position-detail">{pos.detail}</p>
              <div className="company-position-tags">
                {pos.tags.map((tag) => (
                  <span className="company-tag" key={tag}>{tag}</span>
                ))}
              </div>
              <button className="company-apply-btn" type="button">
                Başvur →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CompanyProfile;
