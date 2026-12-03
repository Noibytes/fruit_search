import FruitCard from "./FruitCard.jsx";

export default function FruitGrid({ fruits, favs, onToggleFav, onOpen }) {
  return (
    <div className="row g-4">
      {fruits.map((fruit) => (
        <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={fruit.id}>
          <FruitCard
            fruit={fruit}
            isFav={favs.has(fruit.id)}
            onToggleFav={onToggleFav}
            onOpen={onOpen}
          />
        </div>
      ))}
    </div>
  );
}
