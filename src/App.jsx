import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StudentForm from "./components/StudentForm";
import FeeList from "./components/FeeList";
import PaymentForm from "./components/PaymentForm";
import Summary from "./components/Summary";
import Receipt from "./components/Receipt";
import feeStructure from "./data/feeStructure";
import { validateScholarship } from "./utils/validators";
import {
  calculateSubtotal,
  calculateDiscount,
  calculateFine,
  calculateTotal,
  formatRupees,
} from "./utils/calculations";

const STORAGE_KEY = "college_fee_payment_history";

// Helper: returns IDs of all mandatory fees so they are selected by default
function getMandatoryFeeIds() {
  return feeStructure.filter((fee) => fee.mandatory).map((fee) => fee.id);
}

// Helper: safely reads saved payment history from localStorage
function loadHistoryFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function App() {
  // ---------------- MODULE 3: STATE MANAGEMENT ----------------
  const [student, setStudent] = useState(null);
  const [selectedFeeIds, setSelectedFeeIds] = useState(getMandatoryFeeIds);
  const [payment, setPayment] = useState({
    mode: "UPI",
    scholarshipPercent: 0,
    isLate: false,
  });
  const [receipt, setReceipt] = useState(null);
  const [history, setHistory] = useState(loadHistoryFromStorage);

  // Incrementing this key cleanly resets controlled inputs inside child forms
  const [formResetKey, setFormResetKey] = useState(0);

  // Sync payment history to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [history]);

  // ---------------- LIVE CALCULATIONS (MODULE 3) ----------------
  // Derive full fee objects for the currently selected IDs
  const selectedFees = feeStructure.filter((fee) =>
    selectedFeeIds.includes(fee.id)
  );

  const subtotal = calculateSubtotal(selectedFees);
  const discount = calculateDiscount(subtotal, payment.scholarshipPercent);
  const fine = calculateFine(payment.isLate);
  const total = calculateTotal(subtotal, discount, fine);

  const isScholarshipValid =
    validateScholarship(payment.scholarshipPercent) === "";
  const canGenerateReceipt = Boolean(student) && isScholarshipValid;

  // ---------------- EVENT HANDLERS (MODULE 3) ----------------

  // Toggles an optional fee; mandatory fees are locked and cannot be unchecked
  function handleToggleFee(feeId) {
    const targetFee = feeStructure.find((fee) => fee.id === feeId);
    if (!targetFee || targetFee.mandatory) {
      return;
    }

    setSelectedFeeIds((prevIds) =>
      prevIds.includes(feeId)
        ? prevIds.filter((id) => id !== feeId)
        : [...prevIds, feeId]
    );
  }

  // Called by StudentForm (Module 1) on valid submit
  function handleStudentSubmit(studentData) {
    setStudent(studentData);
  }

  // Called by PaymentForm (Module 1) on valid submit
  function handlePaymentSubmit(paymentData) {
    setPayment(paymentData);
  }

  // Creates a receipt matching the shared data contract and saves it to history
  function handleGenerateReceipt() {
    if (!canGenerateReceipt) {
      return;
    }

    const year = new Date().getFullYear();
    const sequence = String(history.length + 1).padStart(4, "0");
    const receiptNo = `RCP-${year}-${sequence}`;

    const date = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    const newReceipt = {
      receiptNo,
      date,
      student,
      selectedFees,
      subtotal,
      discount,
      fine,
      total,
      mode: payment.mode,
    };

    setReceipt(newReceipt);
    setHistory((prev) => [newReceipt, ...prev]);
  }

  // Resets forms, selected optional fees, and current receipt (keeps history)
  function handleReset() {
    setStudent(null);
    setSelectedFeeIds(getMandatoryFeeIds());
    setPayment({
      mode: "UPI",
      scholarshipPercent: 0,
      isLate: false,
    });
    setReceipt(null);
    setFormResetKey((prev) => prev + 1);
  }

  // Optional helper to clear saved history
  function handleClearHistory() {
    setHistory([]);
    localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <div className="app-shell">
      {/* MODULE 4: Header */}
      <Header />

      <main className="container main-content">
        {/* MODULE 4: Two-column workspace (hidden during print) */}
        <div className="workspace-grid no-print">
          {/* Left Column: Forms and Fee List */}
          <div className="left-column">
            {/* MODULE 1: Student Details Form */}
            <StudentForm
              key={`student-${formResetKey}`}
              onSubmit={handleStudentSubmit}
              isSaved={Boolean(student)}
            />

            {/* MODULE 2: Fee Selection List */}
            <FeeList
              fees={feeStructure}
              selectedFeeIds={selectedFeeIds}
              onToggleFee={handleToggleFee}
            />

            {/* MODULE 1: Payment & Discount Form */}
            <PaymentForm
              key={`payment-${formResetKey}`}
              payment={payment}
              onChange={setPayment}
              onSubmit={handlePaymentSubmit}
            />
          </div>

          {/* Right Column: Live Summary Card */}
          <div className="right-column">
            {/* MODULE 4: Live Summary */}
            <Summary
              subtotal={subtotal}
              discount={discount}
              fine={fine}
              total={total}
              scholarshipPercent={
                isScholarshipValid ? Number(payment.scholarshipPercent) : 0
              }
              paymentMode={payment.mode}
              canGenerate={canGenerateReceipt}
              onGenerateReceipt={handleGenerateReceipt}
              onReset={handleReset}
            />
          </div>
        </div>

        {/* MODULE 4: Printable Receipt (ONLY this prints via @media print) */}
        <Receipt receipt={receipt} />

        {/* MODULE 3: Payment History persisted in localStorage */}
        <section className="card history-card no-print">
          <div className="card-header">
            <h2>Payment History ({history.length})</h2>
            {history.length > 0 && (
              <button
                type="button"
                className="btn-link"
                onClick={handleClearHistory}
              >
                Clear History
              </button>
            )}
          </div>

          {history.length === 0 ? (
            <p className="muted-text">
              No receipts generated yet. Complete the forms above to record a
              payment.
            </p>
          ) : (
            <ul className="history-list">
              {history.map((item) => (
                <li key={item.receiptNo} className="history-item">
                  <div>
                    <strong>{item.receiptNo}</strong> — {item.student.name} (
                    {item.student.rollNo})
                    <div className="muted-text">
                      {item.date} • {item.student.course} • {item.mode}
                    </div>
                  </div>
                  <div className="history-right">
                    <strong>{formatRupees(item.total)}</strong>
                    <button
                      type="button"
                      className="btn-link"
                      onClick={() => setReceipt(item)}
                    >
                      View Receipt
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      {/* MODULE 4: Footer */}
      <Footer />
    </div>
  );
}

export default App;
