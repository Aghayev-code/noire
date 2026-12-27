import { social } from "../data/site";

export const SocialLinks = () => (
  <ul>
    {social.map((s) => (
      <li key={s.label}><a className="link" href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>
    ))}
  </ul>
);
