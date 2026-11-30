import { useState } from "react";
import { validateStudentForm } from "../utils/validators";

// Dropdown options
const COURSES = ["B.Tech CSE", "B.Tech ECE", "BCA", "BBA", "B.Sc IT", "MCA"];
const SEMESTERS = [
  "Semester 1",
  "Semester 2",
  "Semester 3",
  "Semester 4",
  "Semester 5",
  "Semester 6",
  "Semester 7",
  "Semester 8",
];

// Module 1: Controlled student details form with inline validation
function StudentForm({ onSubmit, isSaved }) {
  // Controlled form state matching the shared `student` contract
  const [formData, setFormData] = useState({
    name: "",
    rollNo: "",
    email: "",
    phone: "",
    course: "",
    semester: "",
  });

  // Tracks which fields the user has visited (for on-blur validation)
  const [touched, setTouched] = useState({});

  // Calculate all current validation errors
  const errors = validateStudentForm(formData);

  // The form is valid only when every field has an empty error string
  const isFormValid = Object.values(errors).every((err) => err === "");

  // Update field value as the user types
  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // Mark a field as touched when the user leaves it
  function handleBlur(event) {
    const { name } = event.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));
  }

  // Validate everything on submit and pass clean data to parent
  function handleSubmit(event) {
    event.preventDefault();

    // Mark all fields as touched so any remaining errors become visible
    setTouched({
      name: true,
      rollNo: true,
      email: true,
      phone: true,
      course: true,
      semester: true,
    });

    if (!isFormValid) {
      return;
    }

    onSubmit({
      ...formData,
      name: formData.name.trim(),
      rollNo: formData.rollNo.trim().toUpperCase(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
    });
  }

  return (
    <section className="card">
      <div className="card-header">
        <h2>1. Student Details</h2>
        {isSaved && <span className="status-badge">Saved</span>}
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          {/* Student Name */}
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="e.g. Ananya Verma"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              className={touched.name && errors.name ? "input-error" : ""}
            />
            {touched.name && errors.name && (
              <span className="error-text">{errors.name}</span>
            )}
          </div>

          {/* Roll Number */}
          <div className="form-group">
            <label htmlFor="rollNo">Roll Number *</label>
            <input
              id="rollNo"
              name="rollNo"
              type="text"
              placeholder="e.g. 24CS1042"
              value={formData.rollNo}
              onChange={handleChange}
              onBlur={handleBlur}
              className={touched.rollNo && errors.rollNo ? "input-error" : ""}
            />
            {touched.rollNo && errors.rollNo && (
              <span className="error-text">{errors.rollNo}</span>
            )}
          </div>

          {/* Email */}
          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="e.g. ananya@college.edu"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={touched.email && errors.email ? "input-error" : ""}
            />
            {touched.email && errors.email && (
              <span className="error-text">{errors.email}</span>
            )}
          </div>

          {/* Phone */}
          <div className="form-group">
            <label htmlFor="phone">Phone Number (10 digits) *</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              maxLength={10}
              placeholder="e.g. 9876543210"
              value={formData.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              className={touched.phone && errors.phone ? "input-error" : ""}
            />
            {touched.phone && errors.phone && (
              <span className="error-text">{errors.phone}</span>
            )}
          </div>

          {/* Course Dropdown */}
          <div className="form-group">
            <label htmlFor="course">Course *</label>
            <select
              id="course"
              name="course"
              value={formData.course}
              onChange={handleChange}
              onBlur={handleBlur}
              className={touched.course && errors.course ? "input-error" : ""}
            >
              <option value="">-- Select Course --</option>
              {COURSES.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
            {touched.course && errors.course && (
              <span className="error-text">{errors.course}</span>
            )}
          </div>

          {/* Semester Dropdown */}
          <div className="form-group">
            <label htmlFor="semester">Semester *</label>
            <select
              id="semester"
              name="semester"
              value={formData.semester}
              onChange={handleChange}
              onBlur={handleBlur}
              className={
                touched.semester && errors.semester ? "input-error" : ""
              }
            >
              <option value="">-- Select Semester --</option>
              {SEMESTERS.map((sem) => (
                <option key={sem} value={sem}>
                  {sem}
                </option>
              ))}
            </select>
            {touched.semester && errors.semester && (
              <span className="error-text">{errors.semester}</span>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={!isFormValid}
        >
          {isSaved ? "Update Student Details" : "Save Student Details"}
        </button>
      </form>
    </section>
  );
}

export default StudentForm;
