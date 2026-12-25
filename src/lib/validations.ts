import type { ContactFormData, ContactFormErrors } from "@/types/forms";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[+\d][\d\s()-]{6,18}$/;

export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};
  if (!data.name.trim()) errors.name = "Enter your name.";
  if (!data.email.trim()) errors.email = "Enter your email address.";
  else if (!EMAIL.test(data.email.trim())) errors.email = "Enter a full email address, like name@example.com.";
  if (data.phone?.trim() && !PHONE.test(data.phone.trim())) errors.phone = "Enter a phone number using digits, or leave this blank.";
  if (data.message.trim().length < 10) errors.message = "Write a message of at least 10 characters.";
  return errors;
}
