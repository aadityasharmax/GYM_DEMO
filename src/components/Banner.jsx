export default function Banner() {
  return (
    <section className="banner">
      <div className="banner__bg">
        <img
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1920&q=80"
          alt="Woman lifting weights"
          loading="lazy"
        />
      </div>
      <div className="container banner__content">
        <h2 className="reveal">
          THE BODY ACHIEVES WHAT<br /><span>THE MIND BELIEVES.</span>
        </h2>
        <a href="#contact" className="btn btn--solid reveal">Claim Your Free Trial Day</a>
      </div>
    </section>
  );
}
