import { useState } from "react";
import { useForm } from "../lib/useForm";
import { email, required } from "../lib/validate";
import { Field } from "./Field";

export function Newsletter() {
  const form = useForm({ newsletter: [required("Enter your email address."), email] });
  const [address, setAddress] = useState("");
  return (
    <div aria-live="polite">
      {form.sent ? (
        <div className="sent">
          <p className="sent-address">{address}</p>
          <p>Your address is valid, and that is as far as it goes. This is a portfolio demonstration, so nothing was sent or stored.</p>
          <button type="button" className="button button-quiet" onClick={form.reset}>Use another address</button>
        </div>
      ) : (
        <form className="newsletter-form" noValidate onSubmit={form.onSubmit}>
          <Field label="Email address" name="newsletter" error={form.errors.newsletter}>
            {(p) => (
              <input
                {...p} type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} enterKeyHint="send" value={address}
                onChange={(e) => { setAddress(e.target.value); form.revalidate("newsletter", e.target.value); }}
              />
            )}
          </Field>
          <button type="submit" className="button">Subscribe</button>
        </form>
      )}
    </div>
  );
}
