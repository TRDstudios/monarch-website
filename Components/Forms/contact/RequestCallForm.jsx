"use client";

import { useState } from "react";
import {
  FormNotice,
  TextArea,
  TextInput,
} from "@/Components/Common/FormInputs";
import { RequestCallFormValidation } from "@/hooks/validations/ContactFormValidationRules";
import useFormvalidation from "@/hooks/validations/useFormvalidation";
import ModalClose from "./ModalClose";
import useApi from "@/hooks/useApi";

export default function RequestCallForm({ onClose }) {
  const [success, setSuccess] = useState("");

  const { postContact } = useApi();

  const initialValues = {
    fullName: "",
    phone: "",
    purpose: "",
  };

  const {
    handleChange,
    handleSubmit,
    errors,
    values,
    setValues,
  } = useFormvalidation(
    handleSave,
    RequestCallFormValidation,
    initialValues
  );

  function handleSave() {
    const payload = {
      name: values.fullName.trim(),
      phone: values.phone.trim(),
      add_project: 39,
      lead_status: "pending",
      stage: "retry",
      key: "Request",
      lead_source: "website",
      other_detail: values.purpose.trim(),
    };

    postContact.mutate(payload, {
      onSuccess: (response) => {
        setSuccess(
          response?.message ||
            "Your call request has been submitted successfully."
        );

        setValues(initialValues);
        onClose?.();
      },
      onError: (error) => {
        console.error(error);

        setSuccess(
          error?.response?.data?.message ||
            "Something went wrong. Please try again."
        );
      },
    });
  }

  const handleFieldChange = (event) => {
    handleChange(event);
    setSuccess("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative bg-white rounded-[10px] md:rounded-[14px] p-5 md:p-8 shadow-lg"
    >
      <ModalClose onClose={onClose} />

      <h2 className="modal-heading">
        Request for a call
      </h2>
      <p className="mt-1.5 md:mt-2 modal-subtext">
        Schedule a call to learn about our programs and find the right fit.
      </p>

      <div className="mt-4 md:mt-6 space-y-3.5 md:space-y-4">
        <TextInput
          input_type={1}
          label="Full name"
          name="fullName"
          value={values.fullName}
          onChange={handleFieldChange}
          invalid={!!errors.fullName}
          error_msg={errors.fullName}
          isrequired
        />

        <TextInput
          input_type={1}
          label="Contact Number"
          name="phone"
          value={values.phone}
          onChange={handleFieldChange}
          invalid={!!errors.phone}
          error_msg={errors.phone}
          isrequired
        />

        <TextArea
          label="Purpose"
          name="purpose"
          value={values.purpose}
          onChange={handleFieldChange}
          invalid={!!errors.purpose}
          error_msg={errors.purpose}
          placeholder="Tell us about your requirements"
          isrequired
        />
      </div>

      <div className="mt-5 md:mt-6 grid grid-cols-2 gap-2 md:gap-3">
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg md:rounded-md bg-[#F0F0F0] py-2.5 md:py-3.5 text-xs sm:text-sm md:text-base font-semibold text-[#2B2B2B] transition hover:bg-[#E5E5E5]"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={postContact.isPending}
          className="rounded-lg md:rounded-md bg-primary py-2.5 md:py-3.5 text-xs sm:text-sm md:text-base font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
        >
          {postContact.isPending ? "Submitting..." : "Submit"}
        </button>
      </div>

      <FormNotice success={success} />
    </form>
  );
}
