import FeeItem from "./FeeItem";

// Module 2: Purely presentational list that maps over fees and renders FeeItem.
function FeeList({ fees, selectedFeeIds, onToggleFee }) {
  return (
    <section className="card">
      <div className="card-header">
        <h2>2. Select Fee Components</h2>
        <span className="muted-text">Mandatory fees cannot be unchecked</span>
      </div>

      <div className="fee-list">
        {fees.map((fee) => (
          <FeeItem
            key={fee.id}
            title={fee.title}
            amount={fee.amount}
            selected={selectedFeeIds.includes(fee.id)}
            mandatory={fee.mandatory}
            onToggle={() => onToggleFee(fee.id)}
          />
        ))}
      </div>
    </section>
  );
}

export default FeeList;
