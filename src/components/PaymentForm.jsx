import { useState } from "react";
import { validateScholarship } from "../utils/validators";

const PAYMENT_MODES = ["UPI", "Card", "Cash", "NetBanking"];

// Module 1: Controlled payment options form
// Calls onChange immediately for live summary updates, and onSubmit on valid submission.
function PaymentForm({ payment, onChange, onSubmit }) {
  const [touchedScholarship, setTouchedScholarship] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const scholarshipError = validateScholarship(payment.scholarshipPercent);
  const isFormValid = scholarshipError === "";

  // Handle radio button, number input, and checkbox changes
  function handleFieldChange(event) {
    const { name, type, value, checked } = event.target;
    const nextValue = type === "checkbox" ? checked : value;

    setConfirmed(false);
    onChange({
      ...payment,
      [name]: nextValue,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setTouchedScholarship(true);

    if (!isFormValid) {
      return;
    }

    setConfirmed(true);
    onSubmit({
      mode: payment.mode,
      scholarshipPercent: Number(payment.scholarshipPercent),
      isLate: payment.isLate,
    });
  }

  return (
    <section className="card">
      <div className="card-header">
        <h2>3. Payment &amp; Discount Options</h2>
        {confirmed && <span className="status-badge">Confirmed</span>}
      </div>

      <form onSubmit={handleSubmit} noValidate>
        {/* Payment Mode Radio Buttons */}
        <div className="form-group">
          <label>Payment Mode *</label>
          <div className="radio-group">
            {PAYMENT_MODES.map((mode) => (
              <label key={mode} className="radio-label">
                <input
                  type="radio"
                  name="mode"
                  value={mode}
                  checked={payment.mode === mode}
                  onChange={handleFieldChange}
                />
                <span>{mode}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="form-grid">
          {/* Scholarship Percentage */}
          <div className="form-group">
            <label htmlFor="scholarshipPercent">
              Scholarship Percentage (0–100%)
            </label>
            <input
              id="scholarshipPercent"
              name="scholarshipPercent"
              type="number"
              min="0"
              max="100"
              value={payment.scholarshipPercent}
              onChange={handleFieldChange}
              onBlur={() => setTouchedScholarship(true)}
              className={
                touchedScholarship && scholarshipError ? "input-error" : ""
              }
            />
            {touchedScholarship && scholarshipError && (
              <span className="error-text">{scholarshipError}</span>
            )}
          </div>

          {/* Late Payment Checkbox */}
          <div className="form-group checkbox-align">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="isLate"
                checked={payment.isLate}
                onChange={handleFieldChange}
              />
              <span>Late Payment (adds ₹500 flat fine)</span>
            </label>
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-secondary"
          disabled={!isFormValid}
        >
          Confirm Payment Options
        </button>
      </form>
    </section>
  );
}

export default PaymentForm;
