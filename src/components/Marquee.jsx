const LINE = "STRENGTH ✦ CARDIO ✦ CROSSFIT ✦ ZUMBA ✦ YOGA ✦ PERSONAL TRAINING ✦ ";

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        <span>{LINE}</span>
        <span>{LINE}</span>
      </div>
    </div>
  );
}
