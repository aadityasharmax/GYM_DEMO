import { PROGRAMS } from "../data.js";

export default function Programs() {
  return (
    <section className="programs section" id="programs">
      <div className="container">
        <div className="section__head">
          <div>
            <p className="section__kicker reveal">What We Offer</p>
            <h2 className="section__title reveal">
              PROGRAMS BUILT<br /><span>FOR RESULTS.</span>
            </h2>
          </div>
          <p className="section__desc reveal">
            Six specialised programs. One goal — a stronger, leaner, more confident you.
          </p>
        </div>

        <div className="programs__grid">
          {PROGRAMS.map((program) => (
            <article className="pcard reveal" key={program.num}>
              <img src={program.img} alt={program.alt} loading="lazy" />
              <div className="pcard__body">
                <span className="pcard__num">{program.num}</span>
                <h3>{program.title}</h3>
                <p>{program.desc}</p>
                <a href="#contact" className="pcard__link">Join Program →</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
