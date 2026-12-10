"use client";

import { useState } from "react";
import {
  FormNotice,
  TextInput,
} from "@/Components/Common/FormInputs";
import { BrochureFormValidation } from "@/hooks/validations/ContactFormValidationRules";
import useFormvalidation from "@/hooks/validations/useFormvalidation";
import useApi from "@/hooks/useApi";
import ModalClose from "./ModalClose";

export default function BrochureForm({ onClose }) {
  const [success, setSuccess] = useState("");

  const { postBrochureContact } = useApi();

  const initialValues = {
    fullName: "",
    email: "",
    phone: "",
  };

  const {
    handleChange,
    handleSubmit,
    errors,
    values,
    setValues,
  } = useFormvalidation(handleSave, BrochureFormValidation, initialValues);

  const handleFieldChange = (event) => {
    handleChange(event);
    setSuccess("");
  };

  function handleSave() {
    const payload = {
      name: values.fullName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
    };

    postBrochureContact.mutate(payload, {
      onSuccess: (response) => {
        setSuccess(
          response?.message || "The brochure link has been sent to your email."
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

  return (
    <form onSubmit={handleSubmit} className="relative bg-white rounded-[10px] md:rounded-[14px] p-5 md:p-8 shadow-lg">
      <ModalClose onClose={onClose} />
      <h2 className="modal-heading">
        Wait! – Want the Program Brochure?
      </h2>
      <p className="mt-1.5 md:mt-2 modal-subtext">
        Share your details and we&apos;ll send you the full Monarch brochure.
      </p>

      <div className="mt-4 md:mt-6 space-y-3.5 md:space-y-4">
        <TextInput input_type={1} label="Full name" name="fullName" value={values.fullName} onChange={handleFieldChange} invalid={!!errors.fullName} error_msg={errors.fullName} isrequired />
        <TextInput input_type={1} label="Your email" name="email" type="email" value={values.email} onChange={handleFieldChange} invalid={!!errors.email} error_msg={errors.email} isrequired />
        <TextInput input_type={1} label="Contact Number" name="phone" value={values.phone} onChange={handleFieldChange} invalid={!!errors.phone} error_msg={errors.phone} isrequired />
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
          disabled={postBrochureContact.isPending}
          className="rounded-lg md:rounded-md bg-primary py-2.5 md:py-3.5 text-xs sm:text-sm md:text-base font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
        >
          {postBrochureContact.isPending ? "Submitting..." : "Send Brochure"}
        </button>
      </div>
      <FormNotice success={success} />
    </form>
  );
}
