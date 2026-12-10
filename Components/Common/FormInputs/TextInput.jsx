import FieldError from "./FieldError";

const inputBase =
  "h-12 w-full rounded-xl border border-[#D9D9D9] bg-white px-3 text-[13px] text-[#2B2B2B] outline-none transition placeholder:text-[#767676] focus:border-primary md:text-base";

export default function TextInput({
  label,
  name,
  value,
  onChange,
  error,
  error_msg,
  invalid,
  required = false,
  isrequired = false,
  type = "text",
  input_type,
  placeholder = "",
}) {
  const fieldError = error || error_msg;
  const isInvalid = invalid || !!fieldError;

  return (
    <label className="block">
      <span className="mb-2 block text-[13px] font-medium text-[#2B2B2B] md:text-base">
        {label}
        {(required || isrequired) && <span className="text-red-600"> *</span>}
      </span>
      <input
        className={`${inputBase} ${isInvalid ? "border-red-500" : ""}`}
        name={name}
        value={value}
        type={input_type === 2 ? "number" : type}
        placeholder={placeholder}
        onChange={onChange}
      />
      <FieldError message={fieldError} />
    </label>
  );
}
