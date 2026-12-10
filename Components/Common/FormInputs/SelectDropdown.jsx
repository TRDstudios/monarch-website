import FieldError from "./FieldError";

const inputBase =
  "h-12 w-full rounded-xl border border-[#D9D9D9] bg-white px-3 text-[13px] text-[#2B2B2B] outline-none transition placeholder:text-[#767676] focus:border-primary md:text-base";

export default function SelectDropdown({
  label,
  name,
  value,
  onChange,
  error,
  error_msg,
  invalid,
  required = false,
  isrequired = false,
  placeholder = "Select from option",
  options = [],
  options_data = [],
  setValues,
  values,
}) {
  const fieldError = error || error_msg;
  const isInvalid = invalid || !!fieldError;
  const selectOptions = options_data.length > 0 ? options_data : options;

  const handleChange = (event) => {
    if (onChange) {
      onChange(event);
      return;
    }

    if (setValues) {
      setValues({ ...values, [name]: event.target.value });
    }
  };

  return (
    <label className="block">
      <span className="mb-2 block text-[13px] font-medium text-[#2B2B2B] md:text-base">
        {label}
        {(required || isrequired) && <span className="text-red-600"> *</span>}
      </span>
      <select
        className={`${inputBase} appearance-none text-[#2B2B2B] ${
          isInvalid ? "border-red-500" : ""
        } ${!value ? "text-[#767676]" : ""}`}
        name={name}
        value={value}
        onChange={handleChange}
      >
        <option value="">{placeholder}</option>
        {selectOptions.map((option) => (
          <option key={option.value || option} value={option.value || option} className="text-black/80">
            {option.label || option}
          </option>
        ))}
      </select>
      <FieldError message={fieldError} />
    </label>
  );
}
