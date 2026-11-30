import ReceiptRow from "./ReceiptRow";
import { formatRupees } from "../utils/calculations";

// Module 4: Printable official fee receipt.
// Uses ReceiptRow to display each selected fee item.
function Receipt({ receipt }) {
  if (!receipt) {
    return null;
  }

  return (
    <section className="receipt-wrapper" id="printable-receipt">
      <div className="receipt-card">
        {/* College Header */}
        <div className="receipt-header">
          <div>
            <h2 className="college-name">
              National Institute of Technology &amp; Sciences
            </h2>
            <p className="college-meta">
              Official Semester Fee Payment Receipt
            </p>
          </div>
          <div className="receipt-meta">
            <p>
              <strong>Receipt No:</strong> {receipt.receiptNo}
            </p>
            <p>
              <strong>Date:</strong> {receipt.date}
            </p>
          </div>
        </div>

        {/* Student Information */}
        <div className="receipt-student-grid">
          <p>
            <strong>Student Name:</strong> {receipt.student.name}
          </p>
          <p>
            <strong>Roll Number:</strong> {receipt.student.rollNo}
          </p>
          <p>
            <strong>Course:</strong> {receipt.student.course}
          </p>
          <p>
            <strong>Semester:</strong> {receipt.student.semester}
          </p>
          <p>
            <strong>Email:</strong> {receipt.student.email}
          </p>
          <p>
            <strong>Phone:</strong> {receipt.student.phone}
          </p>
        </div>

        {/* Fee Breakdown Table */}
        <table className="receipt-table">
          <thead>
            <tr>
              <th>Fee Component</th>
              <th className="text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {receipt.selectedFees.map((fee) => (
              <ReceiptRow key={fee.id} label={fee.title} amount={fee.amount} />
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td>Subtotal</td>
              <td className="text-right">{formatRupees(receipt.subtotal)}</td>
            </tr>
            <tr>
              <td>Scholarship Discount</td>
              <td className="text-right">- {formatRupees(receipt.discount)}</td>
            </tr>
            <tr>
              <td>Late Payment Fine</td>
              <td className="text-right">+ {formatRupees(receipt.fine)}</td>
            </tr>
            <tr className="receipt-total-row">
              <td>Total Paid</td>
              <td className="text-right">{formatRupees(receipt.total)}</td>
            </tr>
          </tfoot>
        </table>

        {/* Footer Info & Print Action */}
        <div className="receipt-footer">
          <p>
            <strong>Payment Mode:</strong> {receipt.mode}
          </p>
          <p className="receipt-note">
            This is a computer-generated receipt and does not require a physical
            signature.
          </p>
        </div>

        <div className="receipt-actions no-print">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => window.print()}
          >
            Print Receipt
          </button>
        </div>
      </div>
    </section>
  );
}

export default Receipt;
