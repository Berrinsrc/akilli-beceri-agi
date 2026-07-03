import { useState } from "react";
import "./SearchBar.css";

const SKILL_POOL = [
  "Python",
  "PostgreSQL",
  "React",
  "ROS",
  "YOLO",
  "C++",
  "Java",
  "STM32",
  "Siber Güvenlik",
  "İHA ve Drone Rotalama",
  "Örgü ve El Sanatları",
  "Seyahat ve Rota Planlama",
  "Fotoğrafçılık",
  "Evcil Hayvan Bakımı",
  "Mobilya Kurulumu",
  "Kişisel Antrenman",
  "Dijital Pazarlama",
  "Etkinlik Organizasyonu",
];

function SearchBar() {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const filtered =
    query.length > 0
      ? SKILL_POOL.filter((skill) =>
          skill.toLocaleLowerCase("tr-TR").includes(query.toLocaleLowerCase("tr-TR"))
        )
      : [];

  const showDropdown = isFocused && filtered.length > 0;

  const handleSelect = (skill) => {
    setQuery(skill);
    setIsFocused(false);
  };

  return (
    <div className="search-bar-container">
      <div className="search-bar">
        <input
          className="search-bar-input"
          type="text"
          placeholder="Yetenek veya uzmanlık ara…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 150)}
        />
        <button className="search-bar-btn" type="button">
          Ara
        </button>
      </div>

      {showDropdown && (
        <ul className="search-dropdown">
          {filtered.map((skill) => (
            <li
              className="search-dropdown-item"
              key={skill}
              onMouseDown={() => handleSelect(skill)}
            >
              {skill}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SearchBar;
