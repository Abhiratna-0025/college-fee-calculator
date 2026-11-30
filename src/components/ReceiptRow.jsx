import { formatRupees } from "../utils/calculations";

// Module 2: Purely presentational table row used inside the Receipt.
function ReceiptRow({ label, amount }) {
  return (
    <tr>
      <td>{label}</td>
      <td className="text-right">{formatRupees(amount)}</td>
    </tr>
  );
}

export default ReceiptRow;
