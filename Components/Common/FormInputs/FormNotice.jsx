export default function FormNotice({ success }) {
  if (!success) return null;

  return (
    <p className="mt-4 rounded-sm bg-[#F4EFEA] px-4 py-3 text-center text-[13px] font-medium text-primary">
      {success}
    </p>
  );
}

