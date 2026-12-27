export type Rule = (value: string) => string | undefined;

export const required = (message: string): Rule => (v) => (v.trim() ? undefined : message);

export const email: Rule = (v) =>
  /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(v.trim()) ? undefined : "Enter an address in the form name@example.com.";

export const minLength = (n: number, message: string): Rule => (v) => (v.trim().length >= n ? undefined : message);

/** The first rule that fails decides the message. */
export const check = (value: string, rules: Rule[]) => {
  for (const rule of rules) {
    const message = rule(value);
    if (message) return message;
  }
};
