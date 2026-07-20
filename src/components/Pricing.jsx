import { PLANS } from "../data.js";

export default function Pricing() {
  return (
    <section className="pricing section" id="pricing">
      <div className="container">
        <div className="section__head section__head--center">
          <p className="section__kicker reveal">Membership</p>
          <h2 className="section__title reveal">
            SIMPLE PLANS.<br /><span>SERIOUS GAINS.</span>
          </h2>
        </div>

        <div className="pricing__grid">
          {PLANS.map((plan) => (
            <article className={`price${plan.hot ? " price--hot" : ""} reveal`} key={plan.name}>
              {plan.hot && <span className="price__tag">Most Popular</span>}
              <h3>{plan.name}</h3>
              <div className="price__amount">
                <sup>₹</sup>{plan.price}<span>{plan.period}</span>
              </div>
              <ul>
                {plan.features.map((f) => (
                  <li key={f.text} className={f.included ? "" : "mute"}>
                    {f.included ? "✔" : "✘"} {f.text}
                  </li>
                ))}
              </ul>
              <a href="#contact" className={`btn ${plan.hot ? "btn--solid" : "btn--ghost"}`}>
                Get Started
              </a>
            </article>
          ))}
        </div>
        <p className="pricing__note reveal">
          * Personal training packages available separately. Couple &amp; student discounts on request.
        </p>
      </div>
    </section>
  );
}
