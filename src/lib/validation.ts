export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** honeypot — must stay empty */
  website: string;
}
export type ContactErrors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Shared by the browser form and the API route so both enforce identical rules. */
export function validateContact(v: Pick<ContactInput, "name" | "email" | "subject" | "message">): ContactErrors {
  const e: ContactErrors = {};
  const name = v.name.trim(), subject = v.subject.trim(), message = v.message.trim();
  if (name.length < 2) e.name = "Please enter your name.";
  else if (name.length > 100) e.name = "Name is too long.";
  if (!EMAIL.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (subject.length < 3) e.subject = "Please add a short subject.";
  else if (subject.length > 150) e.subject = "Subject is too long (150 max).";
  if (message.length < 20) e.message = "Message should be at least 20 characters.";
  else if (message.length > 3000) e.message = "Message is too long (3000 max).";
  return e;
}
