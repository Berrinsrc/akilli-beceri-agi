import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Profile.css";

/* ---- Yaş hesaplama yardımcı fonksiyonu ---- */
function calculateAge(birthDateStr) {
  if (!birthDateStr) return null;
  const birth = new Date(birthDateStr);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

function Profile() {
  const { currentUser } = useAuth();

  /* ---- Fotoğraf state'leri ---- */
  const [coverImage, setCoverImage] = useState(null);
  const [avatarImage, setAvatarImage] = useState(null);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isCoverMenuOpen, setIsCoverMenuOpen] = useState(false);
  const coverInputRef = useRef(null);
  const avatarInputRef = useRef(null);

  /* ---- Düzenleme state'leri (boş başlangıç) ---- */
  const [isEditing, setIsEditing] = useState(false);
  const [bioText, setBioText] = useState("");
  const [education, setEducation] = useState(currentUser?.education || "");
  const [skills, setSkills] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [servicesList, setServicesList] = useState([]);

  /* ---- Yeni eleman ekleme input state'leri ---- */
  const [newSkill, setNewSkill] = useState("");
  const [newExperience, setNewExperience] = useState("");
  const [newServiceTitle, setNewServiceTitle] = useState("");
  const [newServiceDesc, setNewServiceDesc] = useState("");

  /* ---- Türetilmiş profil verisi ---- */
  const username = currentUser?.username
    ? `@${currentUser.username}`
    : "";
  const age = calculateAge(currentUser?.birthDate);
  const initials = currentUser?.initials || "?";

  /* ---- Fotoğraf handler'ları ---- */
  const handleCoverChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setCoverImage(URL.createObjectURL(file));
      setIsCoverMenuOpen(false);
    }
  };

  const handleCoverDelete = () => {
    setCoverImage(null);
    setIsCoverMenuOpen(false);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarImage(URL.createObjectURL(file));
      setIsProfileMenuOpen(false);
    }
  };

  const handleAvatarDelete = () => {
    setAvatarImage(null);
    setIsProfileMenuOpen(false);
  };

  /* ---- Ekleme handler'ları ---- */
  const addSkill = () => {
    const trimmed = newSkill.trim();
    if (trimmed && !skills.includes(trimmed)) {
      setSkills([...skills, trimmed]);
      setNewSkill("");
    }
  };

  const addExperience = () => {
    const trimmed = newExperience.trim();
    if (trimmed) {
      setExperiences([...experiences, trimmed]);
      setNewExperience("");
    }
  };

  const addService = () => {
    const titleTrimmed = newServiceTitle.trim();
    if (titleTrimmed) {
      setServicesList([
        ...servicesList,
        { id: Date.now(), title: titleTrimmed, description: newServiceDesc.trim() },
      ]);
      setNewServiceTitle("");
      setNewServiceDesc("");
    }
  };

  /* ---- Silme handler'ları ---- */
  const removeSkill = (skill) => setSkills(skills.filter((s) => s !== skill));
  const removeExperience = (idx) =>
    setExperiences(experiences.filter((_, i) => i !== idx));
  const removeService = (id) =>
    setServicesList(servicesList.filter((s) => s.id !== id));

  /* ---- Kaydet ---- */
  const handleSave = () => setIsEditing(false);

  /* ---- Boş alan placeholder'ı ---- */
  const EmptyHint = ({ text }) => (
    <p className="profile-empty-hint">{text || "Henüz bir bilgi eklenmemiş."}</p>
  );

  return (
    <div className="profile-page">
      {/* ---- Geri Dönüş ---- */}
      <Link to="/" className="profile-back-link">
        ← Ana Sayfaya Dön
      </Link>

      {/* ---- Kapak ---- */}
      <div className="profile-cover">
        <div
          className={`profile-cover-bg ${!coverImage ? "profile-cover-bg--default" : ""}`}
          style={coverImage ? { backgroundImage: `url(${coverImage})` } : undefined}
        />

        {/* Kapak Düzenle Butonu */}
        <button
          className="profile-cover-edit-btn"
          type="button"
          onClick={() => setIsCoverMenuOpen((prev) => !prev)}
        >
          ⋯
        </button>

        {isCoverMenuOpen && (
          <div className="profile-cover-menu">
            <button
              className="profile-avatar-menu-item"
              type="button"
              onClick={() => coverInputRef.current?.click()}
            >
              Kapak Fotoğrafı Ekle / Değiştir
            </button>
            <button
              className="profile-avatar-menu-item profile-avatar-menu-item--danger"
              type="button"
              onClick={handleCoverDelete}
            >
              Kapağı Sil
            </button>
          </div>
        )}

        <input
          ref={coverInputRef}
          type="file"
          accept="image/*"
          className="profile-file-input"
          onChange={handleCoverChange}
        />
      </div>

      {/* ---- Avatar + Menü ---- */}
      <div className="profile-avatar-section">
        <div className="profile-avatar-wrapper">
          <div
            className="profile-avatar"
            style={avatarImage ? { backgroundImage: `url(${avatarImage})` } : undefined}
            onClick={() => setIsProfileMenuOpen((prev) => !prev)}
          >
            {!avatarImage && initials}
            <div className="profile-avatar-overlay">📷</div>
          </div>

          {isProfileMenuOpen && (
            <div className="profile-avatar-menu">
              <button
                className="profile-avatar-menu-item"
                type="button"
                onClick={() => avatarInputRef.current?.click()}
              >
                Fotoğraf Ekle / Değiştir
              </button>
              <button
                className="profile-avatar-menu-item profile-avatar-menu-item--danger"
                type="button"
                onClick={handleAvatarDelete}
              >
                Fotoğrafı Sil
              </button>
            </div>
          )}
        </div>
        <input
          ref={avatarInputRef}
          type="file"
          accept="image/*"
          className="profile-file-input"
          onChange={handleAvatarChange}
        />
      </div>

      {/* ---- İsim + Username + Yaş ---- */}
      <div className="profile-header">
        <h1 className="profile-name">{currentUser?.name || "Kullanıcı"}</h1>
        {username && <p className="profile-username">{username}</p>}
        {age !== null && <p className="profile-age">{age} yaşında</p>}
      </div>

      {/* ---- Düzenle / Kaydet ---- */}
      <div className="profile-edit-bar">
        {isEditing ? (
          <button className="profile-save-btn" type="button" onClick={handleSave}>
            ✓ Kaydet
          </button>
        ) : (
          <button
            className="profile-edit-btn"
            type="button"
            onClick={() => setIsEditing(true)}
          >
            ✎ Profili Düzenle
          </button>
        )}
      </div>

      {/* ---- Bio ---- */}
      <div className="profile-bio-card">
        <h2 className="profile-section-heading">Hakkımda</h2>
        {isEditing ? (
          <textarea
            className="profile-edit-textarea"
            value={bioText}
            onChange={(e) => setBioText(e.target.value)}
            rows="3"
            placeholder="Kendinizi tanıtın…"
          />
        ) : bioText ? (
          <p className="profile-bio-text">{bioText}</p>
        ) : (
          <EmptyHint />
        )}
      </div>

      {/* ---- İki Sütunlu Gövde ---- */}
      <div className="profile-body">
        {/* Sol — Kişisel Bilgiler + Deneyim + Yetenekler */}
        <aside className="profile-sidebar">
          {/* Eğitim */}
          <div className="profile-info-card">
            <h2 className="profile-section-heading">Eğitim Bilgisi</h2>
            {isEditing ? (
              <input
                className="profile-edit-input"
                type="text"
                value={education}
                onChange={(e) => setEducation(e.target.value)}
                placeholder="Üniversite - Bölüm"
              />
            ) : education ? (
              <p className="profile-info-value">{education}</p>
            ) : (
              <EmptyHint />
            )}
          </div>

          {/* Deneyimler */}
          <div className="profile-info-card">
            <h2 className="profile-section-heading">Deneyimler</h2>
            {experiences.length > 0 ? (
              <ul className="profile-experience-list">
                {experiences.map((exp, idx) => (
                  <li className="profile-experience-item" key={idx}>
                    <span>{exp}</span>
                    {isEditing && (
                      <button
                        className="profile-remove-btn"
                        type="button"
                        onClick={() => removeExperience(idx)}
                      >
                        ✕
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyHint />
            )}
            {isEditing && (
              <div className="profile-add-row">
                <input
                  className="profile-edit-input"
                  type="text"
                  value={newExperience}
                  onChange={(e) => setNewExperience(e.target.value)}
                  placeholder="Yeni deneyim ekle…"
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addExperience())}
                />
                <button className="profile-add-btn" type="button" onClick={addExperience}>
                  +
                </button>
              </div>
            )}
          </div>

          {/* Yetenekler */}
          <div className="profile-info-card">
            <h2 className="profile-section-heading">Yetenekler</h2>
            {skills.length > 0 ? (
              <div className="profile-skills">
                {skills.map((skill) => (
                  <span className="profile-skill-pill" key={skill}>
                    {skill}
                    {isEditing && (
                      <button
                        className="profile-pill-remove"
                        type="button"
                        onClick={() => removeSkill(skill)}
                      >
                        ✕
                      </button>
                    )}
                  </span>
                ))}
              </div>
            ) : (
              <EmptyHint />
            )}
            {isEditing && (
              <div className="profile-add-row">
                <input
                  className="profile-edit-input"
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="Yeni yetenek ekle…"
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
                />
                <button className="profile-add-btn" type="button" onClick={addSkill}>
                  +
                </button>
              </div>
            )}
          </div>
        </aside>

        {/* Sağ — Hizmetler / Projeler */}
        <main className="profile-main">
          <h2 className="profile-section-heading">Verilen Hizmetler / Projeler</h2>

          {servicesList.length > 0 ? (
            <div className="profile-services">
              {servicesList.map((svc) => (
                <div className="profile-service-card" key={svc.id}>
                  <div className="profile-service-card-header">
                    <h3 className="profile-service-title">{svc.title}</h3>
                    {isEditing && (
                      <button
                        className="profile-remove-btn"
                        type="button"
                        onClick={() => removeService(svc.id)}
                      >
                        ✕
                      </button>
                    )}
                  </div>
                  {svc.description && (
                    <p className="profile-service-desc">{svc.description}</p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <EmptyHint />
          )}

          {isEditing && (
            <div className="profile-add-service-form">
              <input
                className="profile-edit-input"
                type="text"
                value={newServiceTitle}
                onChange={(e) => setNewServiceTitle(e.target.value)}
                placeholder="Hizmet / Proje başlığı"
              />
              <textarea
                className="profile-edit-textarea profile-edit-textarea--sm"
                value={newServiceDesc}
                onChange={(e) => setNewServiceDesc(e.target.value)}
                placeholder="Açıklama (isteğe bağlı)"
                rows="2"
              />
              <button className="profile-add-btn profile-add-btn--wide" type="button" onClick={addService}>
                + Hizmet Ekle
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Profile;
