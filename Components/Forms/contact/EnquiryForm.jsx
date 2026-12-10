"use client";

import { useState } from "react";
import {
  FormNotice,
  SelectDropdown,
  SubmitButton,
  TermsText,
  TextArea,
  TextInput,
} from "@/Components/Common/FormInputs";
import { bhkOptions, towerOptions } from "@/hooks/contactFormConfig";
import { EnquiryFormValidation } from "@/hooks/validations/ContactFormValidationRules";
import useFormvalidation from "@/hooks/validations/useFormvalidation";
import FormTabs from "./FormTabs";
import useApi from "@/hooks/useApi";

export default function EnquiryForm({ showTabs = true }) {
  const [success, setSuccess] = useState("");

  const { postContact } = useApi();

  const initialValues = {
    fullName: "",
    email: "",
    phone: "",
    bhk: "",
    tower: "",
    message: "",
  };
  const {
    handleChange,
    handleSubmit,
    errors,
    values,
    setValues,
  } = useFormvalidation(
    handleSave,
    EnquiryFormValidation,
    initialValues
  );
  function handleSave() {
    const bhkMap = {
      "2 BHK": "2_bhk",
      "3 BHK": "3_bhk",
      "4 BHK": "4_bhk",
    };
    const payload = {
      name: values.fullName,
      email: values.email,
      phone: values.phone,
      add_project: 39,
      unit_type: bhkMap[values.bhk] || values.bhk,
      tower: values.tower,
      other_detail: values.message,
      lead_status: "new",
      lead_source: "website",
    };
    postContact.mutate(payload, {
      onSuccess: () => {
        setSuccess("Thank you for your submission!");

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
    <form
      onSubmit={handleSubmit}
      className="[&_input]:h-14 [&_input]:rounded-xl [&_select]:h-14 [&_select]:rounded-xl [&_textarea]:rounded-xl [&_button[type='submit']]:h-14 [&_button[type='submit']]:rounded-xl [&_button[type='submit']]:text-[18px]"
    >
      {showTabs && <FormTabs active="enquiry" onChange={() => { }} />}

      <div className="space-y-3">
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
          label="Your email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleFieldChange}
          invalid={!!errors.email}
          error_msg={errors.email}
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

        <div className="grid gap-3 sm:grid-cols-2">
          <SelectDropdown
            label="Preferred BHK"
            name="bhk"
            value={values.bhk}
            options_data={bhkOptions}
            values={values}
            setValues={setValues}
            invalid={!!errors.bhk}
            error_msg={errors.bhk}
            isrequired
          />

          <SelectDropdown
            label="Tower Preference"
            name="tower"
            value={values.tower}
            options_data={towerOptions}
            values={values}
            setValues={setValues}
            invalid={!!errors.tower}
            error_msg={errors.tower}
            isrequired
          />
        </div>

        <TextArea
          label="Message"
          name="message"
          value={values.message}
          onChange={handleFieldChange}
          invalid={!!errors.message}
          error_msg={errors.message}
          placeholder="Tell us about your requirements"
          isrequired
        />
      </div>

      <SubmitButton loading={postContact.isPending}>
        {postContact.isPending ? "Submitting..." : "Submit Enquiry"}
      </SubmitButton>

      <TermsText />

      <FormNotice success={success} />
    </form>
  );
}
