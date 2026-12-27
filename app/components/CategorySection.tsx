import { type Category, euro } from "../data/menu";
import { Photo } from "./Photo";

export function CategorySection({ category: c }: { category: Category }) {
  return (
    <section id={c.id} className={`category ${c.ground}`} aria-labelledby={`${c.id}-title`}>
      <div className="wrap grid">
        <div className="category-head">
          <h2 id={`${c.id}-title`} className="display">{c.name}</h2>
          <p>{c.intro}</p>
          <Photo name={c.image} sizes="(max-width: 767px) 60vw, 26vw" />
        </div>
        <ul className="category-list">
          {c.items.map((i) => (
            <li key={i.name}>
              <h3>{i.name}</h3>
              <p>{i.note}</p>
              <p className="price">{euro(i.price)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
