import type { ReactNode } from "react";

type Props = {
  label: string;
  name: string;
  error?: string;
  children: (props: { id: string; name: string; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode;
};

export function Field({ label, name, error, children }: Props) {
  const id = `field-${name}`;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children({ id, name, "aria-invalid": Boolean(error), "aria-describedby": error ? `${id}-error` : undefined })}
      <p className="field-error" id={`${id}-error`}>{error}</p>
    </div>
  );
}
