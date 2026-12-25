"use client";

import { useRef, useState, type FormEvent } from "react";
import { CheckGlyph } from "@/components/icons/glyphs";
import { Button } from "@/components/ui/button";
import { validateContactForm } from "@/lib/validations";
import type { ContactFormText } from "@/data/interface";
import type { ContactFormData, ContactFormErrors, EnquiryResult } from "@/types/forms";
import { SelectField, TextAreaField, TextField } from "./field";

interface ContactFormProps {
  text: ContactFormText;
  products: { id: string; name: string }[];
  defaultProductId?: string;
  fallbackEmail: string;
  onSubmit: (data: ContactFormData) => Promise<EnquiryResult>;
}

type Status = "idle" | "submitting" | "invalid" | EnquiryResult["status"];

function readForm(form: HTMLFormElement): ContactFormData {
  const values = new FormData(form);
  const read = (name: string) => String(values.get(name) ?? "").trim();
  return {
    name: read("name"),
    email: read("email"),
    phone: read("phone") || undefined,
    subject: read("subject") || undefined,
    message: read("message"),
    productId: read("productId") || undefined,
  };
}

export function ContactForm({ text, products, defaultProductId, fallbackEmail, onSubmit }: ContactFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [mailto, setMailto] = useState("");
  const defaultProduct = products.find((product) => product.id === defaultProductId);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = readForm(event.currentTarget);
    const found = validateContactForm(data);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      setStatus("invalid");
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setStatus("submitting");
    const product = products.find((item) => item.id === data.productId);
    const body = [data.message, "", data.name, data.phone, product?.name].filter((line) => line !== undefined).join("\n");
    setMailto(`mailto:${fallbackEmail}?subject=${encodeURIComponent(data.subject ?? "")}&body=${encodeURIComponent(body)}`);
    setStatus((await onSubmit(data)).status);
  };

  if (status === "sent") {
    return (
      <div role="status" className="rounded-[var(--radius-frame)] bg-sage p-8 text-forest lg:p-12">
        <CheckGlyph className="size-10" />
        <p className="mt-6 text-title">{text.sent.title}</p>
        <p className="mt-2">{text.sent.description}</p>
      </div>
    );
  }

  const { fields, optional } = text;
  const notSent = status === "failed" || status === "not-configured";
  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
      <TextField id="name" label={fields.name} error={errors.name} autoComplete="name" required />
      <TextField id="email" type="email" label={fields.email} error={errors.email} autoComplete="email" required />
      <TextField id="phone" type="tel" label={fields.phone} hint={optional} error={errors.phone} autoComplete="tel" />
      <SelectField id="productId" label={fields.product} hint={optional} defaultValue={defaultProduct?.id ?? ""}>
        <option value="">{text.noProduct}</option>
        {products.map((product) => (
          <option key={product.id} value={product.id}>{product.name}</option>
        ))}
      </SelectField>
      <TextField id="subject" label={fields.subject} hint={optional} defaultValue={defaultProduct && `${text.subjectFor} ${defaultProduct.name}`} className="sm:col-span-2" />
      <TextAreaField id="message" label={fields.message} error={errors.message} required className="sm:col-span-2" />
      <div className="sm:col-span-2">
        <Button type="submit" disabled={status === "submitting"}>{status === "submitting" ? text.submitting : text.submit}</Button>
        <div role="status" className="mt-5 max-w-[56ch]">
          {status === "invalid" && <p>{text.invalid}</p>}
          {notSent && (
            <p>
              {status === "failed" ? text.failed : text.notConfigured}{" "}
              <a href={mailto} className="link-line font-medium text-pine">{text.emailInstead}</a>
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
