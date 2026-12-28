"use client";

import { useState, type FormEvent } from "react";
import { services } from "@/data/site";

export function InquiryForm() {
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("This form is a preview and does not send or store messages. Please call or WhatsApp us to get in touch.");
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <div className="inquiry-form__heading"><span className="eyebrow">Project enquiry</span><p>Tell us how we can help.</p></div>
      <label className="form-field">
        <span>Your name</span>
        <input autoComplete="name" name="name" placeholder="Name" required />
      </label>
      <label className="form-field">
        <span>Phone number</span>
        <input autoComplete="tel" inputMode="tel" name="phone" placeholder="Phone number" required />
      </label>
      <label className="form-field">
        <span>Service required</span>
        <select defaultValue="" name="service" required>
          <option disabled value="">Select a service</option>
          {services.map((service) => <option key={service.number} value={service.title}>{service.title}</option>)}
        </select>
      </label>
      <label className="form-field">
        <span>Project details</span>
        <textarea name="message" placeholder="A few details about your requirement" rows={3} required />
      </label>
      <button className="button button--primary inquiry-form__submit" type="submit">Prepare enquiry <span aria-hidden="true">↗</span></button>
      <p aria-live="polite" className="inquiry-form__notice">{notice}</p>
      <p className="inquiry-form__fineprint">This form is a front-end preview. Submissions are not sent or stored.</p>
    </form>
  );
}
