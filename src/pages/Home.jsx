import Hero from "../components/Hero";
import SkillCard from "../components/SkillCard";
import "./Home.css";

const MOCK_EXPERTS = [
  {
    id: 1,
    userId: "kaan-yilmaz",
    name: "Kaan Yılmaz",
    initials: "KY",
    title: "Gömülü Sistemler Geliştiricisi",
    tags: ["C", "STM32", "Register Programlama"],
  },
  {
    id: 2,
    userId: "elif-karaca",
    name: "Elif Karaca",
    initials: "EK",
    title: "Görüntü İşleme Uzmanı",
    tags: ["Python", "YOLO", "Radyolojik Veri Hazırlama"],
  },
  {
    id: 3,
    userId: "murat-demir",
    name: "Murat Demir",
    initials: "MD",
    title: "Otonom Sistem Geliştirici",
    tags: ["ROS", "C++", "Drone Rotalama"],
  },
];

function Home() {
  return (
    <>
      <Hero />
      <section className="skill-cards-grid">
        {MOCK_EXPERTS.map((expert) => (
          <SkillCard
            key={expert.id}
            userId={expert.userId}
            name={expert.name}
            initials={expert.initials}
            title={expert.title}
            tags={expert.tags}
          />
        ))}
      </section>
    </>
  );
}

export default Home;
