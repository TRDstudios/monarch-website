"use client";

import { ToggleContactForm } from "@/Components/Forms/ContactForms";
import { useSearchParams } from "next/navigation";

export default function TabAwareContactForm() {
  const searchParams = useSearchParams();
  const defaultTab = searchParams.get("tab") || "enquiry";
  return <ToggleContactForm defaultTab={defaultTab} />;
}
