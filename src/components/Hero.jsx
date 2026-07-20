import { useEffect, useRef } from "react";
import { STATS } from "../data.js";

function StatCounter({ count, suffix, label }) {
  const numRef = useRef(null);

  useEffect(() => {
    const el = numRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const duration = 1600;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min((now - start) / duration, 1);
            el.textContent = Math.round(count * (1 - Math.pow(1 - p, 3)));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [count]);

  return (
    <div className="stat">
      <span className="stat__num" ref={numRef}>0</span>
      <span className="stat__plus">{suffix}</span>
      <span className="stat__label">{label}</span>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__bg">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80"
          alt="Gym interior with dumbbells"
        />
        <div className="hero__overlay"></div>
      </div>

      <div className="container hero__content">
        <p className="hero__kicker reveal">⚡ No shortcuts. Just sweat.</p>
        <h1 className="hero__title">
          <span className="reveal d1">TRAIN</span>
          <span className="hero__title-stroke reveal d2">HARD.</span>
          <span className="reveal d3">TRANSFORM</span>
          <span className="hero__title-accent reveal d4">HARDER.</span>
        </h1>
        <p className="hero__sub reveal d5">
          Welcome to <strong>SHUBH FIT — THE GYM</strong>. Premium equipment, certified
          coaches, and a community that shows up every single day. Your strongest self
          starts here.
        </p>
        <div className="hero__actions reveal d6">
          <a href="#pricing" className="btn btn--solid">Start Free Trial</a>
          <a href="#programs" className="btn btn--ghost">Explore Programs</a>
        </div>

        <div className="hero__stats reveal d7">
          {STATS.map((s) => (
            <StatCounter key={s.label} {...s} />
          ))}
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll down"><span></span></a>
    </section>
  );
}
