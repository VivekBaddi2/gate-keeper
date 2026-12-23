"use client";

import { X } from "lucide-react";

function getLocalDateValue() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function VisitorForm({ onClose, onSubmit }) {
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    onSubmit({
      name: formData.get("name").trim(),
      phone: formData.get("phone").trim(),
      company: formData.get("company").trim(),
      purpose: formData.get("purpose").trim(),
      host: formData.get("host").trim(),
      visitDate: formData.get("visitDate") || getLocalDateValue(),
    });
  }

  return (
    <div className="visitor-modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section
        className="visitor-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="visitor-form-title"
      >
        <div className="visitor-modal-header">
          <div>
            <p className="modal-eyebrow">VISITOR REGISTRATION</p>
            <h2 id="visitor-form-title">Add visitor</h2>
          </div>
          <button
            className="modal-close-button"
            type="button"
            aria-label="Close visitor form"
            onClick={onClose}
          >
            <X aria-hidden="true" />
          </button>
        </div>

        <form className="visitor-form" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Full name <b>*</b></span>
            <input autoFocus name="name" type="text" minLength="2" required />
          </label>
          <label className="form-field">
            <span>Phone number <b>*</b></span>
            <input
              name="phone"
              type="tel"
              inputMode="tel"
              pattern="[+]?[0-9(). -]{7,20}"
              title="Enter a phone number with 7 to 20 digits or common phone characters."
              required
            />
          </label>
          <label className="form-field">
            <span>Company</span>
            <input name="company" type="text" />
          </label>
          <label className="form-field">
            <span>Purpose of visit <b>*</b></span>
            <input name="purpose" type="text" minLength="2" required />
          </label>
          <label className="form-field">
            <span>Person to meet / Host <b>*</b></span>
            <input name="host" type="text" minLength="2" required />
          </label>
          <label className="form-field">
            <span>Expected visit date</span>
            <input name="visitDate" type="date" defaultValue={getLocalDateValue()} />
          </label>

          <div className="visitor-form-actions">
            <button className="secondary-action" type="button" onClick={onClose}>
              Cancel
            </button>
            <button className="primary-action" type="submit">
              Add visitor
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}