import { type FormEvent, useState } from "react";
import { type Rule, check } from "./validate";

type Rules = Record<string, Rule[]>;

/** Validates on submit, then again as each field with an error is corrected. */
export function useForm(rules: Rules) {
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const next = Object.fromEntries(Object.entries(rules).map(([k, r]) => [k, check(String(data.get(k) ?? ""), r)]));
    setErrors(next);
    const first = Object.keys(rules).find((k) => next[k]);
    if (first) (form.elements.namedItem(first) as HTMLElement).focus();
    else setSent(true);
  };

  const revalidate = (name: string, value: string) => {
    if (errors[name]) setErrors((e) => ({ ...e, [name]: check(value, rules[name]) }));
  };

  return { errors, sent, onSubmit, revalidate, reset: () => setSent(false) };
}
