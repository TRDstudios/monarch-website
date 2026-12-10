"use client";

import { useState } from "react";
import {
  FormNotice,
  SubmitButton,
  TermsText,
  TextInput,
} from "@/Components/Common/FormInputs";
import { SiteVisitFormValidation } from "@/hooks/validations/ContactFormValidationRules";
import useFormvalidation from "@/hooks/validations/useFormvalidation";
import FormTabs from "./FormTabs";
import useApi from "@/hooks/useApi";

export default function SiteVisitForm({ showTabs = true }) {
  const [success, setSuccess] = useState("");

  const { postContact } = useApi();

  const initialValues = {
    fullName: "",
    phone: "",
    preferredDate: "",
    timeSlot: "",
    visitors: "",
  };

  const {
    handleChange,
    handleSubmit,
    errors,
    values,
    setValues,
  } = useFormvalidation(
    handleSave,
    SiteVisitFormValidation,
    initialValues
  );

  function handleSave() {
    const payload = {
      name: values.fullName,
      phone: values.phone,
      add_project: 39,
      expected_sitevisit: `${values.preferredDate} ${values.timeSlot}`,
      lead_status: "pending",
      stage: "expected_site_visit",
      key:"Expected",
      lead_source: "website",
    other_detail: `member-of-visit: ${values.visitors}`,
    };

    postContact.mutate(payload, {
      onSuccess: (response) => {
        setSuccess(
          response?.message ||
            "Thank you! Your site visit request has been received."
        );

        setValues(initialValues);
      },
      onError: (error) => {
        console.error(error);
        setSuccess("");
      },
    });
  }

  const handleFieldChange = (event) => {
    handleChange(event);
    setSuccess("");
  };

  return (
    <form onSubmit={handleSubmit}>
      {showTabs && <FormTabs active="siteVisit" onChange={() => {}} />}

      <div className="space-y-5">
        <TextInput
          input_type={1}
          label="Full Name"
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

        <div className="grid gap-5 md:grid-cols-2">
          <TextInput
            input_type={1}
            label="Preferred Date"
            name="preferredDate"
            type="date"
            value={values.preferredDate}
            onChange={handleFieldChange}
            invalid={!!errors.preferredDate}
            error_msg={errors.preferredDate}
            isrequired
          />

          <TextInput
            input_type={1}
            label="Preferred Time"
            name="timeSlot"
            type="time"
            value={values.timeSlot}
            onChange={handleFieldChange}
            invalid={!!errors.timeSlot}
            error_msg={errors.timeSlot}
            isrequired
          />
        </div>

        <TextInput
          input_type={2}
          label="No. of Visitors"
          name="visitors"
          value={values.visitors}
          onChange={handleFieldChange}
          invalid={!!errors.visitors}
          error_msg={errors.visitors}
          placeholder="Enter number of visitors"
          isrequired
        />
      </div>

      <SubmitButton loading={postContact.isPending}>
        {postContact.isPending
          ? "Submitting..."
          : "Confirm Site Visit"}
      </SubmitButton>

      <TermsText />

      <FormNotice success={success} />
    </form>
  );
}