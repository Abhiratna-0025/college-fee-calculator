// Pure calculation functions for fee totals.
// None of these functions modify state or external variables.

/**
 * Adds up the amount of all selected fee items.
 * @param {Array} selectedFees - Array of fee objects { id, title, amount, mandatory }
 * @returns {number}
 */
export function calculateSubtotal(selectedFees) {
  return selectedFees.reduce((sum, fee) => sum + fee.amount, 0);
}

/**
 * Calculates the scholarship discount amount.
 * Safely returns 0 if percent is invalid so the UI never displays NaN.
 * @param {number} subtotal
 * @param {number|string} percent
 * @returns {number}
 */
export function calculateDiscount(subtotal, percent) {
  const numericPercent = Number(percent);
  if (
    percent === "" ||
    Number.isNaN(numericPercent) ||
    numericPercent < 0 ||
    numericPercent > 100
  ) {
    return 0;
  }
  return Math.round((subtotal * numericPercent) / 100);
}

/**
 * Returns a flat ₹500 fine if payment is late, otherwise ₹0.
 * @param {boolean} isLate
 * @returns {number}
 */
export function calculateFine(isLate) {
  return isLate ? 500 : 0;
}

/**
 * Calculates the final payable total.
 * @param {number} subtotal
 * @param {number} discount
 * @param {number} fine
 * @returns {number}
 */
export function calculateTotal(subtotal, discount, fine) {
  const total = subtotal - discount + fine;
  return total < 0 ? 0 : total;
}

/**
 * Formats a number in Indian Rupee style (e.g., 45000 -> "₹45,000").
 * @param {number} amount
 * @returns {string}
 */
export function formatRupees(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}
