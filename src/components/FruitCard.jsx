import { getFruitInfo } from "../data/fruitInfo.js";

export default function FruitCard({ fruit, isFav, onToggleFav, onOpen }) {
  const info = getFruitInfo(fruit);
  const { calories, sugar } = fruit.nutrition;

  return (
    <article className="card fruit-card h-100" style={{ "--accent": info.color }}>
      <button
        type="button"
        className={`fav-btn ${isFav ? "on" : ""}`}
        aria-pressed={isFav}
        aria-label={isFav ? `Remove ${fruit.name} from saved` : `Save ${fruit.name}`}
        onClick={() => onToggleFav(fruit.id)}
      >
        {isFav ? "♥" : "♡"}
      </button>

      <button type="button" className="card-main" onClick={() => onOpen(fruit)}>
        <span className="sticker" aria-hidden="true">{info.emoji}</span>
        <h3 className="fruit-name">{fruit.name}</h3>
        <p className="fruit-family">{fruit.family} family</p>
        <ul className="mini-stats">
          <li><strong>{calories}</strong> kcal</li>
          <li><strong>{sugar} g</strong> sugar</li>
        </ul>
        <p className="peek">{info.benefits[0]}</p>
        <span className="open-hint">See eating benefits</span>
      </button>
    </article>
  );
}
