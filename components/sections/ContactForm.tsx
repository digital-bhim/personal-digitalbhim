"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, Send, ShieldAlert } from "lucide-react";
import { contactSchema, type ContactFormValues } from "@/lib/contact-schema";
import { serviceOptions } from "@/data/site";

type FormState = "idle" | "success" | "error";

export function ContactForm() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [responseMessage, setResponseMessage] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    defaultValues: { consent: false, website: "" },
  });

  async function onSubmit(values: ContactFormValues) {
    setFormState("idle");
    setResponseMessage("");

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      setFormState("error");
      setResponseMessage(parsed.error.issues[0]?.message || "Please check the form and try again.");
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        setFormState("error");
        setResponseMessage(data.message || "Please check the form and try again.");
        return;
      }

      setFormState("success");
      setResponseMessage(data.message || "Thank you. Your message has been received.");
      reset();
    } catch {
      setFormState("error");
      setResponseMessage("The form could not connect to the email service. Please try again or email us directly.");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <label className="honeypot">
        Website
        <input tabIndex={-1} autoComplete="off" {...register("website")} />
      </label>
      <label>
        Full name
        <input type="text" autoComplete="name" placeholder="Your full name" {...register("fullName", { required: true })} />
        {errors.fullName ? <span role="alert">{errors.fullName.message}</span> : null}
      </label>
      <label>
        Email address
        <input type="email" autoComplete="email" placeholder="you@example.com" {...register("email", { required: true })} />
        {errors.email ? <span role="alert">{errors.email.message}</span> : null}
      </label>
      <label>
        Phone number
        <input type="tel" autoComplete="tel" placeholder="9813815784" {...register("phone")} />
      </label>
      <label>
        Company name
        <input type="text" autoComplete="organization" placeholder="Company or project" {...register("company")} />
      </label>
      <label>
        Service required
        <select defaultValue="" {...register("service", { required: true })}>
          <option value="" disabled>
            Select a service
          </option>
          {serviceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.service ? <span role="alert">{errors.service.message}</span> : null}
      </label>
      <label>
        Estimated budget
        <input type="text" placeholder="Example: NPR 50,000" {...register("budget")} />
      </label>
      <label className="full">
        Message
        <textarea rows={5} placeholder="Tell me about your business goals and what you want to improve." {...register("message", { required: true })} />
        {errors.message ? <span role="alert">{errors.message.message}</span> : null}
      </label>
      <label className="consent full">
        <input type="checkbox" {...register("consent", { required: true })} />
        <span>I agree to be contacted about my inquiry. No private credentials or sensitive account details should be sent here.</span>
      </label>
      {errors.consent ? <p className="form-message error full" role="alert">{errors.consent.message}</p> : null}
      {responseMessage ? (
        <p className={`form-message ${formState}`} role="status">
          {formState === "success" ? <CheckCircle2 size={18} /> : <ShieldAlert size={18} />}
          {responseMessage}
        </p>
      ) : null}
      <button className="button primary full" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Submit Inquiry"} <Send size={17} />
      </button>
    </form>
  );
}
