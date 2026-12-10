const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+]?[0-9\s-]{10,16}$/;

function validateRequiredFields(values, requiredFields = []) {
  const errors = {};

  requiredFields.forEach((field) => {
    const value = String(values[field] || "").trim();

    if (!value) {
      errors[field] = "This field is required";
      return;
    }

    if (field === "email" && !emailPattern.test(value)) {
      errors[field] = "Enter a valid email address";
    }

    if (field === "phone" && !phonePattern.test(value)) {
      errors[field] = "Enter a valid contact number";
    }

    if (field === "visitors" && Number(value) < 1) {
      errors[field] = "Enter at least 1 visitor";
    }
  });

  return errors;
}

export function EnquiryFormValidation(values) {
  return validateRequiredFields(values, [
    "fullName",
    "email",
    "phone",
    "bhk",
    
    "message",
  ]);
}

export function HomeEnquiryFormValidation(values) {
  return validateRequiredFields(values, [
    "fullName",
    "phone",
    "bhk",
    "message",
  ]);
}

export function SiteVisitFormValidation(values) {
  return validateRequiredFields(values, [
    "fullName",
    "phone",
    "preferredDate",
    "timeSlot",
    "visitors",
  ]);
}

export function BrochureFormValidation(values) {
  return validateRequiredFields(values, ["fullName", "email", "phone"]);
}

export function RequestCallFormValidation(values) {
  return validateRequiredFields(values, ["fullName", "phone", "purpose"]);
}

export default validateRequiredFields;
