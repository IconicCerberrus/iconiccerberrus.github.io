import { useState } from "react";
import courses from "../content/courses-en.json";
import formula from "../content/formula.json";
import { RotateCcw, ShoppingBag } from "lucide-react";
const proposals = [
  "Shared calendar",
  "Study rooms",
  "Library hours",
  "Bike parking",
];
function Proposals() {
  const [approved, update] = useState([2]);
  return (
    <>
      <div className="row">
        <strong>Proposal review</strong>
        <button onClick={() => update([2])}>
          <RotateCcw size={15} /> Reset
        </button>
      </div>
      <p aria-live="polite">
        {approved.length} approved · {proposals.length - approved.length} in
        review
      </p>
      <progress max={proposals.length} value={approved.length} />
      {proposals.map((item, i) => (
        <div className="row" key={item}>
          {item}
          <button
            aria-pressed={approved.includes(i)}
            onClick={() =>
              update(
                approved.includes(i)
                  ? approved.filter((n) => n !== i)
                  : [...approved, i],
              )
            }
          >
            {approved.includes(i) ? "Approved · Undo" : "Approve"}
          </button>
        </div>
      ))}
    </>
  );
}
function Batch() {
  const [size, change] = useState(120);
  return (
    <>
      <label htmlFor="size">Batch size · {size} kg</label>
      <input
        id="size"
        type="range"
        min="10"
        max="500"
        step="10"
        value={size}
        onChange={(e) => change(e.target.valueAsNumber)}
      />
      <div className="mix">
        {formula.map((part, i) => (
          <span
            key={part.name}
            style={{
              width: part.percent + "%",
              background: ["var(--blue)", "var(--pink)", "#ffac75"][i],
            }}
          />
        ))}
      </div>
      <div aria-live="polite">
        {formula.map((p) => (
          <div className="row" key={p.name}>
            Component {p.name} · {p.percent}%
            <b>{(p.percent * size) / 100} kg</b>
          </div>
        ))}
        <div className="row">
          Total <strong>{size} kg</strong>
        </div>
      </div>
    </>
  );
}
function Academy() {
  const [basket, setBasket] = useState<string[]>([]);
  const [filter, setFilter] = useState("All");
  const [view, setView] = useState("catalog");
  const current = courses.find((c) => c.id === view);
  const selected = courses.filter((c) => basket.includes(c.id));
  const browse = (
    <button onClick={() => setView("catalog")}>All courses</button>
  );
  return (
    <>
      <div className="row">
        <strong>INLEARN Academy</strong>
        <button onClick={() => setView("basket")}>
          <ShoppingBag size={16} /> Basket ({selected.length})
        </button>
      </div>
      <div aria-live="polite">
        {current ? (
          <>
            <h3>{current.title}</h3>
            <p>{current.description}</p>
            <ol>
              {current.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <div className="row">
              {browse}
              <button
                onClick={() => {
                  if (!basket.includes(view)) setBasket([...basket, view]);
                  setView("basket");
                }}
              >
                {basket.includes(view) ? "View basket" : "Add to basket"}
              </button>
            </div>
          </>
        ) : view === "basket" ? (
          <>
            {selected.map((c) => (
              <div className="row" key={c.id}>
                {c.title}
                <button
                  onClick={() => setBasket(basket.filter((id) => id !== c.id))}
                >
                  Remove
                </button>
              </div>
            ))}
            <p>
              {basket.length
                ? "Total study time · " +
                  selected.reduce((sum, c) => sum + c.hours, 0) +
                  " hours"
                : "Your basket is empty."}
            </p>
            {browse}
          </>
        ) : (
          <>
            <div className="filters">
              {["All", ...new Set(courses.map((c) => c.category))].map(
                (cat) => (
                  <button
                    key={cat}
                    aria-pressed={filter === cat}
                    onClick={() => setFilter(cat)}
                  >
                    {cat}
                  </button>
                ),
              )}
            </div>
            {courses
              .filter((c) => filter === "All" || c.category === filter)
              .map((c) => (
                <div className="row" key={c.id}>
                  <div>
                    <small>
                      {c.category} · {c.hours} hours
                    </small>
                    <br />
                    {c.title}
                  </div>
                  <button onClick={() => setView(c.id)}>Details</button>
                </div>
              ))}
          </>
        )}
      </div>
    </>
  );
}
export function Demo({ id }: { id: string }) {
  return (
    <div className="demo">
      {id === "innogen" ? (
        <Proposals />
      ) : id === "recipe" ? (
        <Batch />
      ) : (
        <Academy />
      )}
    </div>
  );
}
