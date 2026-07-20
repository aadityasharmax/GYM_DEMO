import { useState } from "react";

const VERDICTS = [
  { max: 18.5, label: "Underweight — let's build some muscle! 💪", color: "#5ab4ff" },
  { max: 25, label: "Healthy — now let's get strong! 🔥", color: "#d4ff3f" },
  { max: 30, label: "Overweight — we'll torch it together. 🏃", color: "#ffab3f" },
  { max: Infinity, label: "Obese — day one starts today. We've got you. ❤️", color: "#ff5f56" },
];

export default function Bmi() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState(null);

  const onSubmit = (e) => {
    e.preventDefault();
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    if (!h || !w) return;
    const bmi = w / (h * h);
    const verdict = VERDICTS.find((v) => bmi < v.max);
    setResult({ bmi: bmi.toFixed(1), ...verdict });
  };

  return (
    <section className="bmi section" id="bmi">
      <div className="container bmi__grid">
        <div className="bmi__text">
          <p className="section__kicker reveal">Know Your Number</p>
          <h2 className="section__title reveal">
            CHECK YOUR<br /><span>BMI.</span>
          </h2>
          <p className="reveal">
            Your Body Mass Index is the starting line. Calculate it, then let our coaches
            build your roadmap — whether the mission is fat loss, muscle gain or peak
            athletics.
          </p>
          <ul className="bmi__scale reveal">
            <li><span className="dot dot--blue"></span> Below 18.5 — Underweight</li>
            <li><span className="dot dot--green"></span> 18.5 – 24.9 — Healthy</li>
            <li><span className="dot dot--orange"></span> 25.0 – 29.9 — Overweight</li>
            <li><span className="dot dot--red"></span> 30.0+ — Obese</li>
          </ul>
        </div>

        <form className="bmi__card reveal" onSubmit={onSubmit}>
          <label>
            Height (cm)
            <input
              type="number"
              placeholder="e.g. 172"
              min="80"
              max="250"
              required
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
          </label>
          <label>
            Weight (kg)
            <input
              type="number"
              placeholder="e.g. 70"
              min="20"
              max="300"
              required
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </label>
          <button type="submit" className="btn btn--solid">Calculate BMI</button>
          {result && (
            <div className="bmi__result">
              <span className="bmi__value" style={{ color: result.color }}>
                {result.bmi}
              </span>
              <span className="bmi__verdict">{result.label}</span>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
