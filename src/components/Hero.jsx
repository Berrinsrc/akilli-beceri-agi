import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <hr className="hero-divider" />

      <h1 className="hero-title">
        Doğru Yeteneğe <span className="highlight">Anında</span> Ulaşın
      </h1>

      <p className="hero-subtitle">
        Yapay zekâ destekli eşleştirme motorumuz, ihtiyacınıza en uygun
        mikro-danışmanı saniyeler içinde karşınıza getirir.
      </p>

      <button className="hero-cta" type="button">
        🔍 Danışman Bul
      </button>
    </section>
  );
}

export default Hero;
