export default function SubmitButton({ children }) {
  return (
    <button
      type="submit"
      className="mt-5 h-12 w-full rounded-xl bg-primary px-5 text-[18px] font-semibold text-white transition hover:opacity-90"
    >
      {children}
    </button>
  );
}
