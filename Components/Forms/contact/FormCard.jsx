export default function FormCard({ children, className = "" }) {
  return (
    <div className={`rounded-2xl border border-[#E2E2E2] bg-white p-3.5 md:p-4 ${className}`}>
      {children}
    </div>
  );
}
