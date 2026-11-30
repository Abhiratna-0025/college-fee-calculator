// Pure validation helper functions.
// Each function returns an error string if invalid, or an empty string "" if valid.

export function validateName(name) {
  const trimmed = name.trim();
  if (!trimmed) {
    return "Student name is required.";
  }
  // Allows letters and spaces only (e.g., "Aarav Sharma")
  if (!/^[A-Za-z\s]+$/.test(trimmed)) {
    return "Name must contain letters and spaces only.";
  }
  return "";
}

export function validateRollNo(rollNo) {
  const trimmed = rollNo.trim();
  if (!trimmed) {
    return "Roll number is required.";
  }
  // Alphanumeric only (e.g., "24SCSE1010")
  if (!/^[A-Za-z0-9]+$/.test(trimmed)) {
    return "Roll number must be alphanumeric (no spaces or symbols).";
  }
  return "";
}

export function validateEmail(email) {
  const trimmed = email.trim();
  if (!trimmed) {
    return "Email address is required.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return "Enter a valid email address (e.g., name@college.edu).";
  }
  return "";
}

export function validatePhone(phone) {
  const trimmed = phone.trim();
  if (!trimmed) {
    return "Phone number is required.";
  }
  if (!/^\d{10}$/.test(trimmed)) {
    return "Phone number must be exactly 10 digits.";
  }
  return "";
}

export function validateCourse(course) {
  if (!course) {
    return "Please select a course.";
  }
  return "";
}

export function validateSemester(semester) {
  if (!semester) {
    return "Please select a semester.";
  }
  return "";
}

export function validateScholarship(value) {
  // Handle empty string explicitly so Number("") doesn't silently pass as 0
  if (value === "" || value === null || value === undefined) {
    return "Enter a scholarship percentage between 0 and 100.";
  }
  const num = Number(value);
  if (Number.isNaN(num)) {
    return "Scholarship must be a valid number.";
  }
  if (num < 0 || num > 100) {
    return "Scholarship must be between 0% and 100%.";
  }
  return "";
}

// Helper to validate the entire student object at once
export function validateStudentForm(student) {
  return {
    name: validateName(student.name),
    rollNo: validateRollNo(student.rollNo),
    email: validateEmail(student.email),
    phone: validatePhone(student.phone),
    course: validateCourse(student.course),
    semester: validateSemester(student.semester),
  };
}
