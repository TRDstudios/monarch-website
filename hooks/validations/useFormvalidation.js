"use client";

import { useState } from "react";

export default function useFormvalidation(callback, validate, formValues) {
  const [values, setValues] = useState(formValues);
  const [errors, setErrors] = useState({});

  const handleSubmit = (event) => {
    if (event) event.preventDefault();

    const nextErrors = validate(values);

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      callback(values);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  return {
    handleChange,
    handleSubmit,
    setErrors,
    setValues,
    values,
    errors,
  };
}
