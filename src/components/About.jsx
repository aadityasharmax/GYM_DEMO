import { ABOUT_POINTS } from "../data.js";

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="container about__grid">
        <div className="about__media reveal">
          <img
            className="about__img about__img--main"
            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80"
            alt="Athlete training with battle ropes"
          />
          <img
            className="about__img about__img--float"
            src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=600&q=80"
            alt="Barbell squat"
          />
          <div className="about__badge">
            <span className="about__badge-num">5+</span>
            <span>Years of<br />Transformations</span>
          </div>
        </div>

        <div className="about__text">
          <p className="section__kicker reveal">Who We Are</p>
          <h2 className="section__title reveal">
            MORE THAN A GYM.<br /><span>A MOVEMENT.</span>
          </h2>
          <p className="reveal">
            SHUBH FIT was built on one belief — that discipline beats motivation. We're a
            no-excuses training ground where beginners become athletes and athletes become
            legends.
          </p>
          <ul className="about__list">
            {ABOUT_POINTS.map((point) => (
              <li className="reveal" key={point.num}>
                <span>{point.num}</span>
                <div>
                  <strong>{point.title}</strong>
                  <p>{point.desc}</p>
                </div>
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn btn--solid reveal">Visit The Gym</a>
        </div>
      </div>
    </section>
  );
}
