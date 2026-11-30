import { formatRupees } from "../utils/calculations";

// Module 2: Purely presentational component for a single fee row.
// Checkbox is disabled when the fee is mandatory.
function FeeItem({ title, amount, selected, mandatory, onToggle }) {
  return (
    <label className={`fee-item ${selected ? "fee-item-selected" : ""}`}>
      <div className="fee-item-left">
        <input
          type="checkbox"
          checked={selected}
          disabled={mandatory}
          onChange={onToggle}
        />
        <span className="fee-title">{title}</span>
        {mandatory && <span className="mandatory-tag">Mandatory</span>}
      </div>
      <span className="fee-amount">{formatRupees(amount)}</span>
    </label>
  );
}

export default FeeItem;
