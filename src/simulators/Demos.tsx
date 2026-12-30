import { useState } from 'react';

const scenarios = [
  {
    label: 'Faridabad', question: 'When is the coolest time for a walk?',
    answer: 'The temperature dips to 24°C at 7 am, then rises to 33°C by noon.',
    metric: 'Temperature', unit: '°C', times: ['7 am', '9 am', 'Noon', '3 pm', '6 pm'], values: [24, 27, 33, 35, 30],
  },
  {
    label: 'Monsoon', question: 'Which day has the highest chance of rain in Haryana?',
    answer: 'Saturday has the highest chance at 85%. The chance drops to 40% on Sunday.',
    metric: 'Rain chance', unit: '%', times: ['Thu', 'Fri', 'Sat', 'Sun', 'Mon'], values: [20, 55, 85, 40, 15],
  },
  {
    label: 'Travel', question: 'How does visibility change on the Delhi–Faridabad route?',
    answer: 'Morning haze limits visibility to 2 km. It clears toward midday, peaking at 9 km at 1 pm.',
    metric: 'Visibility', unit: ' km', times: ['7 am', '10 am', '1 pm', '4 pm', '7 pm'], values: [2, 5, 9, 7, 4],
  },
];

export function Weather() {
  const [scenario, choose] = useState(scenarios[0]);
  return (
    <div className="sim weather">
      <div className="sim-label">AVANI · Simulated weather data</div>
      <div className="choices" role="group" aria-label="Weather question">
        {scenarios.map(item => <button key={item.label} className="avani-query-btn"
          aria-pressed={scenario === item} onClick={() => choose(item)}>{item.label}</button>)}
      </div>
      <div id="avani-chat-output" aria-live="polite">
        <h4>{scenario.question}</h4>
        <p>{scenario.answer}</p>
        <div className="forecast" role="group" aria-label={scenario.metric}>
          {scenario.values.map((value, i) => (
            <div key={scenario.times[i]}>
              <strong>{value}{scenario.unit}</strong>
              <span style={{ height: 60 * value / Math.max(...scenario.values) }} />
              {scenario.times[i]}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const recipes = [
  { name: 'Hackathon Energizer Brownies', base: 4, ingredients: [
    ['Dark cocoa powder', 60, 'g'], ['Granulated sugar', 150, 'g'], ['Unsalted butter', 100, 'g'],
    ['All-purpose flour', 80, 'g'], ['Whole eggs', 2, 'pcs'], ['Espresso powder', 1, 'tsp'],
  ] },
  { name: 'Mango lassi', base: 2, ingredients: [
    ['Mango', 200, 'g'], ['Yogurt', 240, 'ml'], ['Milk', 100, 'ml'], ['Ground cardamom', .5, 'tsp'],
  ] },
  { name: 'Blueberry pancakes', base: 4, ingredients: [
    ['All-purpose flour', 200, 'g'], ['Milk', 300, 'ml'], ['Whole eggs', 2, 'pcs'],
    ['Blueberries', 100, 'g'], ['Baking powder', 2, 'tsp'],
  ] },
] as const;

export function RecipeScaler() {
  const [index, choose] = useState(0);
  const recipe = recipes[index];
  const [servings, change] = useState<number>(recipe.base);
  const [draft, edit] = useState<string | null>(null);
  function update(value: number) {
    change(Math.min(32, Math.max(1, Math.round(value))));
    edit(null);
  }
  return (
    <div className="sim scaler">
      <label className="sim-label" htmlFor="recipe">Choose a recipe</label>
      <select id="recipe" value={index} onChange={e => {
        const next = Number(e.target.value);
        choose(next);
        update(recipes[next].base);
      }}>{recipes.map((item, i) => <option key={item.name} value={i}>{item.name}</option>)}</select>
      <div className="servings">
        <label htmlFor="portions">Servings</label>
        <button id="serv-minus" aria-label="Decrease servings" disabled={servings === 1} onClick={() => update(servings - 1)}>−</button>
        <input type="number" inputMode="numeric" id="portions" min={1} max={32} value={draft ?? servings}
          onChange={e => {
            const value = e.target.valueAsNumber;
            if (Number.isInteger(value) && value >= 1 && value <= 32) update(value);
            else edit(e.target.value);
          }}
          onKeyDown={e => { if (e.key === 'Enter') e.currentTarget.blur(); }}
          onBlur={() => update(draft ? Number(draft) : servings)} />
        <button id="serv-plus" aria-label="Increase servings" disabled={servings === 32} onClick={() => update(servings + 1)}>+</button>
        <button onClick={() => update(recipe.base)}>Reset</button>
      </div>
      <div className="sim-label" aria-live="polite">{servings} of {recipe.base} original servings · {servings / recipe.base}×</div>
      <dl>{recipe.ingredients.map(([name, amount, unit]) => (
        <div key={name}><dt>{name}</dt><dd>{amount * servings / recipe.base} {unit}</dd></div>
      ))}</dl>
    </div>
  );
}

const restaurants = [
  { name: 'Basil House', dish: 'Pizza', time: 25, rating: 4.6, color: '#af4729' },
  { name: 'Spice Lane', dish: 'Biryani', time: 40, rating: 4.8, color: '#824893' },
  { name: 'Green Bowl', dish: 'Salad', time: 18, rating: 4.3, color: '#147266' },
];

export function LayoutInspector() {
  const [compact, setCompact] = useState(false);
  const [quick, setQuick] = useState(false);
  return (
    <div className="sim inspector">
      <div className="sim-label">Responsive layout study · Sample restaurants</div>
      <div className="choices" role="group" aria-label="Layout and filters">
        <button aria-pressed={!compact} onClick={() => setCompact(false)}>Grid</button>
        <button aria-pressed={compact} onClick={() => setCompact(true)}>List</button>
        <button aria-pressed={quick} onClick={() => setQuick(!quick)}>Under 30 min</button>
      </div>
      <div className={compact ? 'restaurants list' : 'restaurants'} aria-live="polite">
        {restaurants.filter(item => !quick || item.time < 30).map(item => (
          <div className="restaurant" key={item.name}>
            <span style={{ backgroundColor: item.color }}>{item.dish}</span>
            <div><strong>{item.name}</strong><p>★ {item.rating} · {item.time} min</p></div>
          </div>
        ))}
      </div>
      <p>{compact ? 'A single column keeps the delivery time beside each thumbnail.' :
        'The grid fits up to three columns. Each banner keeps its 16:9 ratio as the available width changes.'}</p>
      <p>The original project uses a sticky filter bar and horizontal scrolling for categories.</p>
    </div>
  );
}
