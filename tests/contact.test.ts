import {
  validateContactInquiry,
  submitContactInquiry,
  EmailJsTransport,
} from "@/lib/contact";
import type { EmailTransport, ContactInquiry } from "@/lib/contact";

describe("Contact Inquiry Domain Module", () => {
  describe("validateContactInquiry", () => {
    it("fails validation when fields are missing or empty", () => {
      const result = validateContactInquiry({});
      expect(result.isValid).toBe(false);
      expect(result.errors.name).toBeDefined();
      expect(result.errors.email).toBeDefined();
      expect(result.errors.phone).toBeDefined();
      expect(result.errors.message).toBeDefined();
    });

    it("fails validation when email is invalid", () => {
      const result = validateContactInquiry({
        name: "Ananda Eng",
        email: "not-an-email",
        phone: "+94771234567",
        message: "Hello world",
      });
      expect(result.isValid).toBe(false);
      expect(result.errors.email).toBe("A valid email address is required");
    });

    it("fails validation when phone is too short", () => {
      const result = validateContactInquiry({
        name: "Ananda Eng",
        email: "eng@oaeg.lk",
        phone: "123",
        message: "Hello world",
      });
      expect(result.isValid).toBe(false);
      expect(result.errors.phone).toBeDefined();
    });

    it("passes validation with valid data", () => {
      const result = validateContactInquiry({
        name: "Eng. Ananda",
        email: "eng@oaeg.lk",
        phone: "+94771234567",
        message: "Inquiry about next AGM",
        membership: "Corporate Member",
      });
      expect(result.isValid).toBe(true);
      expect(result.errors).toEqual({});
    });
  });

  describe("submitContactInquiry", () => {
    const validInquiry: ContactInquiry = {
      name: "Eng. Ananda",
      email: "eng@oaeg.lk",
      phone: "+94771234567",
      membership: "Corporate Member",
      message: "Looking to volunteer.",
    };

    it("returns validation error and avoids transport call on invalid input", async () => {
      let transportCalled = false;
      const mockTransport: EmailTransport = {
        send: async () => {
          transportCalled = true;
          return { success: true };
        },
      };

      const result = await submitContactInquiry({ name: "" }, mockTransport);
      expect(result.success).toBe(false);
      expect(transportCalled).toBe(false);
      expect(result.errors?.name).toBeDefined();
    });

    it("invokes transport and returns success on valid input", async () => {
      const mockTransport: EmailTransport = {
        send: async (inquiry) => {
          expect(inquiry.name).toBe("Eng. Ananda");
          return { success: true };
        },
      };

      const result = await submitContactInquiry(validInquiry, mockTransport);
      expect(result.success).toBe(true);
      expect(result.message).toContain("received");
    });

    it("returns error message if transport returns failure", async () => {
      const mockTransport: EmailTransport = {
        send: async () => ({
          success: false,
          error: "Rate limit reached",
        }),
      };

      const result = await submitContactInquiry(validInquiry, mockTransport);
      expect(result.success).toBe(false);
      expect(result.message).toBe("Rate limit reached");
    });
  });

  describe("EmailJsTransport", () => {
    it("returns unconfigured message when credentials are empty", async () => {
      const transport = new EmailJsTransport({
        serviceId: "",
        templateId: "",
        publicKey: "",
      });

      const res = await transport.send({
        name: "Test",
        email: "test@oaeg.lk",
        phone: "12345678",
        message: "Hi",
      });

      expect(res.success).toBe(false);
      expect(res.error).toContain("unconfigured");
    });

    it("dispatches request to EmailJS REST endpoint when credentials are provided", async () => {
      const originalFetch = global.fetch;
      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        text: async () => "OK",
      });

      const transport = new EmailJsTransport({
        serviceId: "service_123",
        templateId: "template_123",
        publicKey: "pub_123",
      });

      const res = await transport.send({
        name: "Eng. Ananda",
        email: "test@oaeg.lk",
        phone: "12345678",
        message: "Hello",
      });

      expect(res.success).toBe(true);
      expect(global.fetch).toHaveBeenCalledWith(
        "https://api.emailjs.com/api/v1.0/email/send",
        expect.objectContaining({
          method: "POST",
        }),
      );

      global.fetch = originalFetch;
    });
  });
});
