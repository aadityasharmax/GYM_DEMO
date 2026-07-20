import { useEffect, useState } from "react";
import { SITE, waLink } from "../config.js";

const EMPTY = { name: "", phone: "", goal: "", msg: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [sent, setSent] = useState(false);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  useEffect(() => {
    if (!sent) return;
    const t = setTimeout(() => setSent(false), 6000);
    return () => clearTimeout(t);
  }, [sent]);

  const onSubmit = (e) => {
    e.preventDefault();
    const text =
      "Hi SHUBH FIT! I'd like to book a free trial.\n" +
      `Name: ${form.name}\nPhone: ${form.phone}\nGoal: ${form.goal}` +
      (form.msg ? `\nNote: ${form.msg}` : "");
    window.open(waLink(text), "_blank", "noopener");
    setSent(true);
    setForm(EMPTY);
  };

  return (
    <section className="contact section" id="contact">
      <div className="container contact__grid">
        <div className="contact__info">
          <p className="section__kicker reveal">Get In Touch</p>
          <h2 className="section__title reveal">
            YOUR FIRST REP<br /><span>STARTS HERE.</span>
          </h2>

          <ul className="contact__list">
            <li className="reveal">
              <span className="contact__icon">📍</span>
              <div>
                <strong>Address</strong>
                <p>{SITE.address}</p>
              </div>
            </li>
            <li className="reveal">
              <span className="contact__icon">📞</span>
              <div>
                <strong>Phone / WhatsApp</strong>
                <p><a href={`tel:+${SITE.phoneRaw}`}>{SITE.phoneDisplay}</a></p>
              </div>
            </li>
            <li className="reveal">
              <span className="contact__icon">⏰</span>
              <div>
                <strong>Timings</strong>
                <p>
                  {SITE.timings.week}<br />
                  {SITE.timings.sunday}
                </p>
              </div>
            </li>
            <li className="reveal">
              <span className="contact__icon">📸</span>
              <div>
                <strong>Follow Us</strong>
                <p>
                  <a href={SITE.socials.instagram} rel="noopener">Instagram</a> ·{" "}
                  <a href={SITE.socials.facebook} rel="noopener">Facebook</a> ·{" "}
                  <a href={SITE.socials.googleMaps} rel="noopener">Google Maps</a>
                </p>
              </div>
            </li>
          </ul>
        </div>

        <form className="contact__form reveal" onSubmit={onSubmit}>
          <h3>Book Your Free Trial</h3>
          <label>
            Name
            <input
              type="text"
              placeholder="Your full name"
              required
              value={form.name}
              onChange={set("name")}
            />
          </label>
          <label>
            Phone
            <input
              type="tel"
              placeholder="+91 XXXXX XXXXX"
              pattern="[+0-9 ]{10,15}"
              required
              value={form.phone}
              onChange={set("phone")}
            />
          </label>
          <label>
            Goal
            <select required value={form.goal} onChange={set("goal")}>
              <option value="" disabled>Select your goal</option>
              <option>Fat Loss</option>
              <option>Muscle Gain</option>
              <option>General Fitness</option>
              <option>Personal Training</option>
            </select>
          </label>
          <label>
            Message
            <textarea
              rows="3"
              placeholder="Anything we should know?"
              value={form.msg}
              onChange={set("msg")}
            />
          </label>
          <button type="submit" className="btn btn--solid">Send Request</button>
          {sent && (
            <p className="contact__success">
              ✅ Request received! We'll call you within 24 hours.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
