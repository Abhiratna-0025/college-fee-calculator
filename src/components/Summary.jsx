import { formatRupees } from "../utils/calculations";

// Module 4: Live fee calculation summary card displayed in the right column.
function Summary({
  subtotal,
  discount,
  fine,
  total,
  scholarshipPercent,
  paymentMode,
  canGenerate,
  onGenerateReceipt,
  onReset,
}) {
  return (
    <aside className="card summary-card">
      <h2>Live Fee Summary</h2>

      <div className="summary-rows">
        <div className="summary-row">
          <span>Subtotal</span>
          <span>{formatRupees(subtotal)}</span>
        </div>

        <div className="summary-row discount-row">
          <span>Scholarship Discount ({scholarshipPercent || 0}%)</span>
          <span>- {formatRupees(discount)}</span>
        </div>

        <div className="summary-row fine-row">
          <span>Late Payment Fine</span>
          <span>+ {formatRupees(fine)}</span>
        </div>

        <div className="summary-row">
          <span>Payment Mode</span>
          <strong>{paymentMode}</strong>
        </div>

        <hr className="summary-divider" />

        <div className="summary-row summary-total">
          <span>Total Payable</span>
          <span>{formatRupees(total)}</span>
        </div>
      </div>

      {!canGenerate && (
        <p className="hint-text">
          Save valid student details and a valid scholarship (0–100%) to
          generate the receipt.
        </p>
      )}

      <div className="summary-actions">
        <button
          type="button"
          className="btn btn-primary btn-full"
          disabled={!canGenerate}
          onClick={onGenerateReceipt}
        >
          Generate Fee Receipt
        </button>

        <button
          type="button"
          className="btn btn-outline btn-full"
          onClick={onReset}
        >
          Reset Form
        </button>
      </div>
    </aside>
  );
}

export default Summary;
