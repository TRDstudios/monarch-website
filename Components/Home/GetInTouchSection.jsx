"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Building2, Clock3, Headset, Mail } from "lucide-react";

import {
  FormNotice,
  SelectDropdown,
  SubmitButton,
  TermsText,
  TextArea,
  TextInput,
} from "@/Components/Common/FormInputs";

import {
  bhkOptions,
  towerOptions,
} from "@/hooks/contactFormConfig";

import {
  HomeEnquiryFormValidation,
} from "@/hooks/validations/ContactFormValidationRules";

import useFormvalidation from "@/hooks/validations/useFormvalidation";
import useApi from "@/hooks/useApi";

// const contactCards = [
//   {
//     icon: Building2,
//     label: "Head office",
//     lines: ["Atmakur, Mangalagiri,", "Andhra Pradesh"],
//   },
//   {
//     icon: Headset,
//     label: "Call Center",
//     lines: ["+91- 871 271 7222"],
//     href: "tel:+91- 871 271 7222",
//     lines: ["+91- 871 271 7333"],
//     href: "tel:+91- 871 271 7333",
//   },
//   {
//     icon: Mail,
//     label: "Email",
//     lines: [" sales1@livingatmonarch.com"],
//     href: "mailto:sales1@livingatmonarch.com",
//     lines: [" sales2@livingatmonarch.com"],
//     href: "mailto:sales2@livingatmonarch.com",
//   },
//   {
//     icon: Clock3,
//     label: "Working Hours",
//     lines: ["Mon–Sat, 10:00AM–", "6:00PM IST"],
//   },
// ];
const contactCards = [
  {
    icon: Building2,
    label: "Head office",
    items: [
      { text: "Atmakur, Mangalagiri," },
      { text: "Andhra Pradesh" },
    ],
  },
  {
    icon: Headset,
    label: "Call Center",
    items: [
      { text: "+91-871 271 7222", href: "tel:+918712717222" },
      { text: "+91-871 271 7333", href: "tel:+918712717333" },
    ],
  },
  {
    icon: Mail,
    label: "Email",
    items: [
      { text: "sales1@livingatmonarch.com", href: "mailto:sales1@livingatmonarch.com" },
      { text: "sales2@livingatmonarch.com", href: "mailto:sales2@livingatmonarch.com" },
    ],
  },
  {
    icon: Clock3,
    label: "Working Hours",
    items: [
      { text: "Mon–Sat, 10:00AM–" },
      { text: "6:00PM IST" },
    ],
  },
];
export default function GetInTouchSection() {
  const [success, setSuccess] = useState("");

  const { postContact } = useApi();

  const initialValues = {
    fullName: "",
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
    HomeEnquiryFormValidation,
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
      phone: values.phone,
      add_project: 39,
      unit_type: bhkMap[values.bhk] || values.bhk,
      tower: values.tower,
      other_detail: values.message,
      lead_status: "new",
      lead_source: "website",
    };

    postContact.mutate(payload, {
      onSuccess: (response) => {
        setSuccess(
          response?.message ||
            "Thank you — our team will be in touch shortly."
        );

        setValues(initialValues);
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
    <section className="w-full bg-white">
      <div
        className="
          mx-auto
          w-full
          max-w-[1440px]
          px-5
          py-10
          sm:px-8
          lg:px-16
          lg:py-[62px]
          xl:px-[64px]
        "
      >
        <motion.div
          initial={{
            opacity: 0,
            y: 400,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.08,
          }}
          transition={{
            duration: 1.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            grid
            grid-cols-1
            gap-10
            lg:grid-cols-[0.92fr_1fr]
            lg:gap-[56px]
            xl:gap-[72px]
          "
        >
          {/* ================= LEFT SIDE ================= */}
          <div className="w-full">
            <h2
              className="
                text-[28px]
                font-medium
                leading-[1.22]
                tracking-[-0.03em]
                text-[#2B2B2B]
                md:text-[42px]
              "
            >
              Get in Touch, With Our Team
            </h2>

            <p
              className="
                mt-[14px]
                text-[18px]
                leading-[24px]
                text-[#5C5C5C]
              "
            >
              Fill out the form below and our team will get back to you
              within 1–2 business days
            </p>

            {/* CONTACT CARDS */}
            <div
              className="
                mt-[27px]
                grid
                grid-cols-2
                gap-4
              "
            >
              {contactCards.map(
                ({ icon: Icon, label, lines, href }) => {
                  const Card = href ? "a" : "div";

                  return (
                    <Card
                      key={label}
                      href={href}
                      className="
                        flex
                        min-h-[126px]
                        flex-col
                        rounded-[10px]
                        border
                        border-[#E5E5E5]
                        bg-[#FAFAFA]
                        p-[15px]
                        transition-colors
                        hover:bg-[#F0EEEA]
                        md:min-h-[166px]
                      "
                    >
                      {/* ICON + TITLE */}
                      <div className="flex items-center gap-[10px]">
                        <span
                          className="
                            flex
                            h-[32px]
                            w-[32px]
                            shrink-0
                            items-center
                            justify-center
                            rounded-[10px]
                            bg-white
                          "
                        >
                          <Icon
                            size={24}
                            strokeWidth={1.8}
                            className="text-primary"
                          />
                        </span>

                        <span
                          className="
                            text-[16px]
                            font-medium
                            leading-[20px]
                            text-[#2B2B2B]
                            md:text-[20px]
                          "
                        >
                          {label}
                        </span>
                      </div>

                      {/* CARD CONTENT */}
                      <div
                        className="
                          mt-auto
                          pt-4
                          text-[13px]
                          leading-[20px]
                          text-[#2B2B2B]
                          md:text-[18px]
                        "
                      >
                        {lines.map((line, index) => (
                          <div key={`${line}-${index}`}>
                            {line}
                          </div>
                        ))}
                      </div>
                    </Card>
                  );
                }
              )}
            </div>
          </div>

          {/* ================= RIGHT SIDE ================= */}
          <form
            onSubmit={handleSubmit}
            className="
              w-full
              space-y-[14px]
            "
          >
            {/* FULL NAME */}
            <TextInput
              input_type={1}
              label="Full name"
              name="fullName"
              value={values.fullName}
              onChange={handleFieldChange}
              invalid={!!errors.fullName}
              error_msg={errors.fullName}
              placeholder="Kumar Sai Arja"
              isrequired
            />

            {/* CONTACT NUMBER */}
            <TextInput
              input_type={1}
              label="Contact Number"
              name="phone"
              value={values.phone}
              onChange={handleFieldChange}
              invalid={!!errors.phone}
              error_msg={errors.phone}
              placeholder="+91 9492906956"
              isrequired
            />

            {/* BHK + TOWER */}
            <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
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
              />
            </div>

            {/* MESSAGE */}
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

            {/* BUTTON */}
            <SubmitButton loading={postContact.isPending}>
              {postContact.isPending
                ? "Submitting..."
                : "Submit Enquiry"}
            </SubmitButton>

            {/* TERMS */}
            <TermsText />

            {/* SUCCESS / ERROR */}
            <FormNotice success={success} />
          </form>
        </motion.div>
      </div>
    </section>
  );
}