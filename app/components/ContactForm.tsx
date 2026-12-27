import { useForm } from "../lib/useForm";
import { email, minLength, required } from "../lib/validate";
import { Field } from "./Field";

export function ContactForm() {
  const { errors, sent, onSubmit, revalidate, reset } = useForm({
    name: [required("Enter your name.")],
    email: [required("Enter your email address."), email],
    topic: [required("Choose a subject.")],
    message: [required("Write a message."), minLength(10, "Write at least ten characters, so we can help.")],
  });

  return (
    <div aria-live="polite">
      {sent ? (
        <div className="sent">
          <p>Everything is filled in correctly. This is a portfolio demonstration, so your message was not sent or stored.</p>
          <button type="button" className="button" onClick={reset}>Write another</button>
        </div>
      ) : (
        <form className="contact-form" noValidate onSubmit={onSubmit}>
          <Field label="Name" name="name" error={errors.name}>
            {(p) => <input {...p} autoComplete="name" onChange={(e) => revalidate("name", e.target.value)} />}
          </Field>
          <Field label="Email address" name="email" error={errors.email}>
            {(p) => <input {...p} type="email" autoComplete="email" onChange={(e) => revalidate("email", e.target.value)} />}
          </Field>
          <Field label="Subject" name="topic" error={errors.topic}>
            {(p) => (
              <select {...p} defaultValue="" onChange={(e) => revalidate("topic", e.target.value)}>
                <option value="" disabled>Choose one</option>
                <option>A table for a group</option>
                <option>Coffee for your office</option>
                <option>Press and photography</option>
                <option>Something else</option>
              </select>
            )}
          </Field>
          <Field label="Message" name="message" error={errors.message}>
            {(p) => <textarea {...p} rows={5} onChange={(e) => revalidate("message", e.target.value)} />}
          </Field>
          <button type="submit" className="button">Send message</button>
        </form>
      )}
    </div>
  );
}
