import { useEffect, useState } from "react";
import NutrientBar from "./NutrientBar.jsx";
import { getFruitInfo } from "../data/fruitInfo.js";

export default function FruitDetail({ fruit, isFav, onToggleFav, onClose }) {
  const [animate, setAnimate] = useState(false);

  // Close on Escape and trigger the bar animation one frame after mounting.
  useEffect(() => {
    if (!fruit) return;
    setAnimate(false);
    const raf = requestAnimationFrame(() => setAnimate(true));
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
    };
  }, [fruit, onClose]);

  if (!fruit) return null;
  const info = getFruitInfo(fruit);
  const n = fruit.nutrition;

  return (
    <div className="drawer-root" role="dialog" aria-modal="true" aria-label={`${fruit.name} details`}>
      <div className="drawer-backdrop" onClick={onClose} />
      <aside className="drawer" style={{ "--accent": info.color }}>
        <button type="button" className="drawer-close" onClick={onClose} aria-label="Close details">✕</button>

        <header className="drawer-head">
          <span className="sticker big" aria-hidden="true">{info.emoji}</span>
          <div>
            <h2>{fruit.name}</h2>
            <p className="taxonomy">
              {fruit.family} family, order {fruit.order}, genus {fruit.genus}
            </p>
          </div>
        </header>

        <section>
          <h3 className="drawer-h">Why it is good for you</h3>
          <ul className="benefit-list">
            {info.benefits.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className="drawer-h">Nutrition per 100 g</h3>
          <NutrientBar label="Calories" value={n.calories} unit="kcal" max={160} open={animate} />
          <NutrientBar label="Sugar" value={n.sugar} unit="g" max={20} open={animate} />
          <NutrientBar label="Carbohydrates" value={n.carbs} unit="g" max={25} open={animate} />
          <NutrientBar label="Protein" value={n.protein} unit="g" max={3} open={animate} />
          <NutrientBar label="Fat" value={n.fat} unit="g" max={15} open={animate} />
        </section>

        <section className="tip">
          <h3 className="drawer-h">How to eat it</h3>
          <p>{info.tip}</p>
        </section>

        <button type="button" className={`btn save-btn ${isFav ? "on" : ""}`} onClick={() => onToggleFav(fruit.id)}>
          {isFav ? "♥ Saved to your list" : "♡ Save to my list"}
        </button>
        <p className="disclaimer">General information, not medical advice.</p>
      </aside>
    </div>
  );
}
