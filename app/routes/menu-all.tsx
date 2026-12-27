import { CategorySection } from "../components/CategorySection";
import { categories } from "../data/menu";
import { pageMeta } from "../lib/meta";

export const meta = () =>
  pageMeta("Menu | NOIRÉ Coffee House", "Espresso, filter coffee, signature drinks, cold coffee, tea and pastries at NOIRÉ Coffee House.", "/menu");

export default function MenuAll() {
  return categories.map((c) => <CategorySection key={c.id} category={c} />);
}
