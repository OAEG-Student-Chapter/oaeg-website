export interface ContactInquiry {
  name: string;
  email: string;
  phone: string;
  membership?: string;
  message: string;
}

export interface ContactActionResult {
  success: boolean;
  message: string;
  errors?: Partial<Record<keyof ContactInquiry, string>>;
}

export interface EmailTransport {
  send(inquiry: ContactInquiry): Promise<{ success: boolean; error?: string }>;
}

export function validateContactInquiry(inquiry: Partial<ContactInquiry>): {
  isValid: boolean;
  errors: Partial<Record<keyof ContactInquiry, string>>;
} {
  const errors: Partial<Record<keyof ContactInquiry, string>> = {};

  if (!inquiry.name || inquiry.name.trim().length === 0) {
    errors.name = "Name is required";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!inquiry.email || !emailRegex.test(inquiry.email.trim())) {
    errors.email = "A valid email address is required";
  }

  if (!inquiry.phone || inquiry.phone.trim().length < 7) {
    errors.phone = "A valid phone number is required";
  }

  if (!inquiry.message || inquiry.message.trim().length === 0) {
    errors.message = "Message or inquiry is required";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export class EmailJsTransport implements EmailTransport {
  private serviceId: string;
  private templateId: string;
  private publicKey: string;
  private privateKey?: string;

  constructor(options?: {
    serviceId?: string;
    templateId?: string;
    publicKey?: string;
    privateKey?: string;
  }) {
    this.serviceId =
      options?.serviceId ??
      (process.env.EMAIL_SERVICE_ID ||
        process.env.NEXT_PUBLIC_EMAIL_SERVICE_ID ||
        "");
    this.templateId =
      options?.templateId ??
      (process.env.EMAIL_TEMPLATE_ID ||
        process.env.NEXT_PUBLIC_EMAIL_TEMPLATE_ID ||
        "");
    this.publicKey =
      options?.publicKey ??
      (process.env.EMAIL_PUBLIC_KEY ||
        process.env.NEXT_PUBLIC_EMAIL_PUBLIC_KEY ||
        "");
    this.privateKey =
      options?.privateKey ??
      process.env.EMAIL_PRIVATE_KEY;
  }

  async send(inquiry: ContactInquiry): Promise<{ success: boolean; error?: string }> {
    if (!this.serviceId || !this.templateId || !this.publicKey) {
      console.warn("EmailJS credentials not configured.");
      return {
        success: false,
        error: "Email service is temporarily unconfigured. Please contact us directly via email.",
      };
    }

    try {
      const payload: Record<string, unknown> = {
        service_id: this.serviceId,
        template_id: this.templateId,
        user_id: this.publicKey,
        template_params: {
          name: inquiry.name,
          email: inquiry.email,
          phone: inquiry.phone,
          membership: inquiry.membership || "Not specified",
          message: inquiry.message,
        },
      };

      if (this.privateKey) {
        payload.accessToken = this.privateKey;
      }

      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("EmailJS dispatch failed:", errorText);
        return {
          success: false,
          error: "Failed to dispatch message. Please try again later or contact us directly.",
        };
      }

      return { success: true };
    } catch (err) {
      console.error("Email dispatch network error:", err);
      return {
        success: false,
        error: "Network error while sending message. Please check your connection and try again.",
      };
    }
  }
}

export async function submitContactInquiry(
  inquiry: Partial<ContactInquiry>,
  transport?: EmailTransport
): Promise<ContactActionResult> {
  const validation = validateContactInquiry(inquiry);
  if (!validation.isValid) {
    return {
      success: false,
      message: "Please fill in all required fields correctly.",
      errors: validation.errors,
    };
  }

  const activeTransport = transport || new EmailJsTransport();
  const delivery = await activeTransport.send(inquiry as ContactInquiry);

  if (!delivery.success) {
    return {
      success: false,
      message: delivery.error || "Unable to send your inquiry. Please try again later.",
    };
  }

  return {
    success: true,
    message: "Thank you! Your message has been received and we will get back to you shortly.",
  };
}
