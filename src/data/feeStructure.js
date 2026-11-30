// Static list of college fee items following the shared data contract:
// { id, title, amount, mandatory }
// Amounts are in Indian Rupees (₹).

const feeStructure = [
  {
    id: "tuition",
    title: "Tuition Fee",
    amount: 45000,
    mandatory: true,
  },
  {
    id: "exam",
    title: "Examination Fee",
    amount: 3500,
    mandatory: true,
  },
  {
    id: "library",
    title: "Library Fee",
    amount: 1500,
    mandatory: true,
  },
  {
    id: "lab",
    title: "Laboratory Fee",
    amount: 4000,
    mandatory: false,
  },
  {
    id: "hostel",
    title: "Hostel Fee",
    amount: 28000,
    mandatory: false,
  },
  {
    id: "transport",
    title: "Transport Fee",
    amount: 12000,
    mandatory: false,
  },
];

export default feeStructure;
