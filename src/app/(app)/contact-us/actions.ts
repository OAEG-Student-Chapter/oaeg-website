"use server";

import { submitContactInquiry, ContactActionResult, ContactInquiry } from "@/lib/contact";

export async function submitContactAction(
  formData: FormData
): Promise<ContactActionResult> {
  const inquiry: Partial<ContactInquiry> = {
    name: ((formData.get("name") as string) || "").trim(),
    email: ((formData.get("email") as string) || "").trim(),
    phone: ((formData.get("phone") as string) || "").trim(),
    membership: ((formData.get("membership") as string) || "").trim(),
    message: ((formData.get("message") as string) || "").trim(),
  };

  return await submitContactInquiry(inquiry);
}
