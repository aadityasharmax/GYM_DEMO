import { TRAINERS } from "../data.js";

export default function Trainers() {
  return (
    <section className="trainers section" id="trainers">
      <div className="container">
        <div className="section__head">
          <div>
            <p className="section__kicker reveal">The Squad</p>
            <h2 className="section__title reveal">
              MEET YOUR<br /><span>COACHES.</span>
            </h2>
          </div>
          <p className="section__desc reveal">
            Certified. Experienced. Relentless. Our coaches train with you, not just for you.
          </p>
        </div>

        <div className="trainers__grid">
          {TRAINERS.map((trainer) => (
            <article className="tcard reveal" key={trainer.name}>
              <div className="tcard__img">
                <img src={trainer.img} alt={trainer.name} loading="lazy" />
              </div>
              <div className="tcard__info">
                <h3>{trainer.name}</h3>
                <p>{trainer.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
