import { useEffect, useRef, useState } from "react";
import { TESTIMONIALS } from "../data.js";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const touchX = useRef(null);
  const count = TESTIMONIALS.length;

  const goTo = (i) => setIndex(((i % count) + count) % count);

  // autoplay, restarts whenever the slide changes
  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), 5500);
    return () => clearInterval(timer);
  }, [index, count]);

  const onTouchStart = (e) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) goTo(index + (dx < 0 ? 1 : -1));
    touchX.current = null;
  };

  return (
    <section className="testi section" id="testimonials">
      <div className="container">
        <div className="section__head section__head--center">
          <p className="section__kicker reveal">Wall of Proof</p>
          <h2 className="section__title reveal">
            REAL PEOPLE.<br /><span>REAL RESULTS.</span>
          </h2>
        </div>

        <div className="testi__slider reveal">
          <div
            className="testi__track"
            style={{ transform: `translateX(-${index * 100}%)` }}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {TESTIMONIALS.map((t) => (
              <blockquote className="testi__card" key={t.name}>
                <div className="testi__stars">★★★★★</div>
                <p>"{t.quote}"</p>
                <footer>
                  <strong>{t.name}</strong>
                  <span>{t.since}</span>
                </footer>
              </blockquote>
            ))}
          </div>
          <div className="testi__nav">
            <button onClick={() => goTo(index - 1)} aria-label="Previous testimonial">←</button>
            <div className="testi__dots">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.name}
                  className={i === index ? "active" : ""}
                  onClick={() => goTo(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button onClick={() => goTo(index + 1)} aria-label="Next testimonial">→</button>
          </div>
        </div>
      </div>
    </section>
  );
}
