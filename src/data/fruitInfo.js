// The API gives taxonomy + nutrition numbers. Eating benefits are curated here
// and matched by fruit name. Anything not listed gets a smart fallback
// generated from its nutrition numbers (see getFruitInfo).
const INFO = {
  apple: { emoji: "🍎", color: "#E4572E", benefits: ["Pectin fibre feeds good gut bacteria and steadies blood sugar", "Quercetin in the skin supports heart health", "Crunching and chewing keeps you full for longer"], tip: "Eat it with the skin on, that is where most antioxidants live." },
  greenapple: { emoji: "🍏", color: "#7CB518", benefits: ["Lower in sugar than red apples, with a tart bite", "Rich in fibre that supports digestion", "Polyphenols help protect cells from damage"], tip: "Slice into salads or pair with peanut butter for a lasting snack." },
  banana: { emoji: "🍌", color: "#F2B705", benefits: ["Potassium supports healthy blood pressure and muscles", "Quick natural energy before exercise", "Vitamin B6 supports mood and brain function"], tip: "Slightly green bananas have more resistant starch for gut health." },
  strawberry: { emoji: "🍓", color: "#D7263D", benefits: ["More vitamin C per bite than most fruit", "Anthocyanins support heart and brain health", "Very low in calories, high in water"], tip: "Wash just before eating so they stay firm and fresh." },
  blueberry: { emoji: "🫐", color: "#4361EE", benefits: ["Among the richest sources of antioxidants", "Linked to better memory and focus", "Vitamin K supports bones"], tip: "Frozen blueberries are just as nutritious as fresh." },
  raspberry: { emoji: "🍇", color: "#C9184A", benefits: ["Exceptionally high in fibre for the calories", "Ellagic acid is studied for its anti-inflammatory effects", "Manganese supports metabolism"], tip: "Stir into plain yoghurt for a low-sugar dessert." },
  blackberry: { emoji: "🫐", color: "#3A0CA3", benefits: ["Fibre and vitamin C in one small berry", "Vitamin K helps blood clot normally", "Dark pigments act as antioxidants"], tip: "Pick plump, deep-black berries; they do not ripen after picking." },
  orange: { emoji: "🍊", color: "#F77F00", benefits: ["Vitamin C supports immunity and skin repair", "Helps your body absorb iron from plant foods", "Folate supports healthy cell growth"], tip: "Eat the whole fruit rather than juice to keep the fibre." },
  tangerine: { emoji: "🍊", color: "#FB8500", benefits: ["Easy-peel source of vitamin C", "Beta-cryptoxanthin supports eye health", "Light, hydrating snack"], tip: "Keep a couple in your bag as a sweet-craving fix." },
  lemon: { emoji: "🍋", color: "#E9C46A", benefits: ["Vitamin C and citric acid support iron absorption", "Adds flavour without salt or sugar", "Citric acid may help prevent kidney stones"], tip: "Squeeze over greens and lentils to unlock more iron." },
  lime: { emoji: "🍈", color: "#80B918", benefits: ["Vitamin C for immune support", "Flavonoids act as antioxidants", "Brightens food without extra calories"], tip: "Roll it on the counter before squeezing for more juice." },
  grapefruit: { emoji: "🍊", color: "#EF6F6C", benefits: ["Hydrating and rich in vitamin C", "Lycopene in pink varieties supports heart health", "Fibre helps you feel full"], tip: "Check with your pharmacist first if you take regular medication; grapefruit can interact with some." },
  watermelon: { emoji: "🍉", color: "#EF476F", benefits: ["About 90% water, perfect for hot days", "Lycopene supports heart and skin health", "Citrulline may ease muscle soreness"], tip: "Chill it, then add a squeeze of lime and a pinch of salt." },
  melon: { emoji: "🍈", color: "#95D5B2", benefits: ["Hydrating with very few calories", "Vitamin C and potassium in a juicy bite", "Gentle on the stomach"], tip: "A fragrant stem end means it is ripe." },
  pineapple: { emoji: "🍍", color: "#E9B824", benefits: ["Bromelain enzyme aids protein digestion", "Vitamin C and manganese for energy and bones", "Natural sweetness satisfies sugar cravings"], tip: "Eat fresh; canned versions are often packed in syrup." },
  mango: { emoji: "🥭", color: "#FF9F1C", benefits: ["Vitamin A supports eyesight and skin", "Vitamin C boosts immunity", "Fibre and enzymes support digestion"], tip: "Pair with protein, like nuts or yoghurt, to soften the sugar rise." },
  papaya: { emoji: "🍈", color: "#FF8552", benefits: ["Papain enzyme supports digestion", "Very high in vitamin C", "Carotenoids protect eyes and skin"], tip: "A squeeze of lime lifts the flavour." },
  kiwi: { emoji: "🥝", color: "#70A288", benefits: ["More vitamin C than an orange, gram for gram", "Actinidin enzyme aids protein digestion", "Fibre supports regularity"], tip: "Halve it and scoop with a spoon; the skin is edible too." },
  kiwifruit: { emoji: "🥝", color: "#70A288", benefits: ["Packed with vitamin C and vitamin K", "Supports digestion and regularity", "Contains serotonin precursors linked to better sleep"], tip: "Eat one or two an hour before bed if you want to test the sleep link." },
  pear: { emoji: "🍐", color: "#A7C957", benefits: ["Among the highest-fibre common fruits", "Sorbitol gently supports digestion", "Hydrating and easy on the stomach"], tip: "Eat them just when the neck gives slightly to a press." },
  peach: { emoji: "🍑", color: "#FFAF87", benefits: ["Vitamins A and C for skin and immunity", "Hydrating summer fruit", "Low in calories, high in flavour"], tip: "Ripen on the counter in a paper bag, then refrigerate." },
  plum: { emoji: "🍑", color: "#7B2D8E", benefits: ["Sorbitol and fibre support digestion", "Antioxidants in the dark skin", "Vitamin K for bone health"], tip: "Dried plums (prunes) concentrate the fibre." },
  apricot: { emoji: "🍑", color: "#FFB563", benefits: ["Beta-carotene for eyes and skin", "Potassium for fluid balance", "Fibre-rich with few calories"], tip: "Dried apricots are sweet and iron-rich, but watch portions." },
  cherry: { emoji: "🍒", color: "#B5179E", benefits: ["Anthocyanins linked to less muscle soreness", "Natural melatonin may support sleep", "Potassium for blood pressure"], tip: "Tart cherries are especially studied for recovery." },
  grapes: { emoji: "🍇", color: "#6A4C93", benefits: ["Resveratrol in the skin supports the heart", "Quick, hydrating energy", "Easy snack with no prep"], tip: "Freeze them for a sorbet-like treat." },
  pomegranate: { emoji: "🍎", color: "#9D0208", benefits: ["Punicalagins are powerful antioxidants", "Supports healthy blood flow", "Fibre-rich seeds add crunch"], tip: "Cut under water so the seeds release cleanly." },
  fig: { emoji: "🌰", color: "#8E5572", benefits: ["Calcium and potassium for bones and blood pressure", "Fibre supports digestion", "Natural sweetness without refined sugar"], tip: "Fresh figs bruise easily, so eat within a couple of days." },
  guava: { emoji: "🍈", color: "#F28482", benefits: ["Extremely high in vitamin C", "Lycopene in pink varieties", "High fibre supports gut health"], tip: "Eat the seeds too; they hold extra fibre." },
  avocado: { emoji: "🥑", color: "#4F772D", benefits: ["Monounsaturated fats support heart health", "Helps you absorb fat-soluble vitamins from other foods", "Potassium and fibre in generous amounts"], tip: "Calorie-dense, so a quarter to half is a good portion." },
  coconut: { emoji: "🥥", color: "#8D6A4F", benefits: ["Medium-chain fats give quick energy", "Fibre-rich flesh", "Coconut water replaces electrolytes"], tip: "Choose fresh flesh or unsweetened flakes." },
  pitaya: { emoji: "🐉", color: "#E5398B", benefits: ["Prebiotic fibre feeds gut bacteria", "Magnesium and vitamin C", "Tiny seeds provide healthy fats"], tip: "Serve cold and scoop straight from the skin." },
  dragonfruit: { emoji: "🐉", color: "#E5398B", benefits: ["Prebiotic fibre feeds gut bacteria", "Magnesium and vitamin C", "Hydrating and low in calories"], tip: "Serve cold and scoop straight from the skin." },
  lychee: { emoji: "🍒", color: "#E56B6F", benefits: ["Vitamin C supports immunity", "Oligonol polyphenols act as antioxidants", "Juicy, hydrating sweetness"], tip: "Peel, remove the stone, and eat within a few days." },
  passionfruit: { emoji: "🍈", color: "#7B2CBF", benefits: ["Very high in fibre for its size", "Vitamins A and C", "Piceatannol is studied for metabolic health"], tip: "Spoon the pulp over yoghurt or oats." },
  durian: { emoji: "🍈", color: "#B7B739", benefits: ["Energy-dense, with healthy fats", "Potassium and B vitamins", "Fibre supports digestion"], tip: "Rich and filling; enjoy small portions." },
  jackfruit: { emoji: "🍈", color: "#C9A227", benefits: ["Good fibre source", "Vitamin C and potassium", "Unripe jackfruit is a popular meat substitute"], tip: "Ripe is sweet; young green jackfruit suits curries." },
  cranberry: { emoji: "🍒", color: "#A4161A", benefits: ["Proanthocyanins may help prevent urinary tract infections", "Very high in antioxidants", "Tart, low in natural sugar"], tip: "Unsweetened is best; many dried versions add sugar." },
  tomato: { emoji: "🍅", color: "#E63946", benefits: ["Lycopene supports heart and skin health", "Cooking with a little oil boosts lycopene absorption", "Vitamin C and potassium"], tip: "Cooked tomatoes release more lycopene than raw." },
  persimmon: { emoji: "🍊", color: "#F4743B", benefits: ["Vitamin A and fibre", "Tannins act as antioxidants", "Honey-sweet when fully ripe"], tip: "Let it go soft before eating to avoid the astringent bite." },
  gooseberry: { emoji: "🍈", color: "#B5C99A", benefits: ["Vitamin C and fibre", "Low in calories", "Tangy flavour with antioxidants"], tip: "Cook with a touch of honey to balance the tartness." },
  lingonberry: { emoji: "🍒", color: "#BA181B", benefits: ["Antioxidant-rich Nordic berry", "Low in sugar, high in fibre", "Polyphenols support heart health"], tip: "Traditional with savoury dishes as a sauce." },
  feijoa: { emoji: "🍈", color: "#9AC14A", benefits: ["Vitamin C and fibre", "Iodine in small amounts", "Aromatic, tropical-sweet flavour"], tip: "Scoop out the pulp and skip the bitter skin." },
};

// Normalise "Green Apple" / "Horned Melon" etc. to a lookup key.
const key = (name) => name.toLowerCase().replace(/[^a-z]/g, "");

// Build useful copy for fruits we haven't curated, from the API numbers.
function deriveFromNutrition(n) {
  const benefits = [];
  if (n.sugar <= 6) benefits.push("Naturally low in sugar, gentle on blood-sugar levels");
  else if (n.sugar >= 14) benefits.push("Naturally sweet, a good swap for sugary snacks");
  if (n.calories <= 45) benefits.push("Light on calories, easy to enjoy in generous portions");
  else if (n.calories >= 100) benefits.push("Energy-dense, great fuel before activity");
  if (n.protein >= 1.5) benefits.push("Offers more protein than most fruits");
  if (n.fat >= 5) benefits.push("Provides healthy fats that keep you full");
  benefits.push("Whole fruit brings fibre, water and vitamins together");
  return benefits.slice(0, 3);
}

export function getFruitInfo(fruit) {
  const curated = INFO[key(fruit.name)];
  if (curated) return curated;
  return {
    emoji: "🍈",
    color: "#6A994E",
    benefits: deriveFromNutrition(fruit.nutrition),
    tip: "Eat it whole and in season for the best flavour and nutrition.",
  };
}
