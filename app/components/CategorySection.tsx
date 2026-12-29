import { type Category, euro, signatures } from "../data/menu";
import { Photo } from "./Photo";

/** Signature drinks carry their own photographs; every other list shares one. */
export function CategorySection({ category: c }: { category: Category }) {
  const pictured = c.id === "signature-drinks";
  return (
    <section id={c.id} className={`category ${c.ground}`} aria-labelledby={`${c.id}-title`}>
      <div className="wrap grid">
        <div className="category-head">
          <h2 id={`${c.id}-title`} className="display">{c.name}</h2>
          <p>{c.intro}</p>
          {!pictured && <Photo name={c.image} sizes="(max-width: 767px) 125vw, 40vw" />}
        </div>
        <ul className={`category-list ${pictured ? "category-pictured" : ""}`}>
          {c.items.map((i) => {
            const drink = pictured && signatures.find((s) => s.name === i.name);
            return (
              <li key={i.name}>
                {drink && <Photo name={drink.image} sizes="(max-width: 767px) 58vw, 30vw" />}
                <h3>{i.name}</h3>
                <p>{i.note}</p>
                <p className="price">{euro(i.price)}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
