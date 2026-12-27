import { useLocation } from "react-router";
import { CategorySection } from "../components/CategorySection";
import { categories } from "../data/menu";
import { pageMeta } from "../lib/meta";

const find = (pathname: string) => {
  const id = pathname.replace(/\/$/, "").split("/").pop();
  return categories.find((c) => c.id === id) ?? categories[0];
};

export function meta({ location }: { location: { pathname: string } }) {
  const c = find(location.pathname);
  return pageMeta(`${c.name} | NOIRÉ menu`, `${c.name} at NOIRÉ Coffee House. ${c.intro}`, `/menu/${c.id}`);
}

export default function MenuCategory() {
  return <CategorySection category={find(useLocation().pathname)} />;
}
