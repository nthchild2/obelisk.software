"use server";

import { Resend } from "resend";

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

interface ActionResult {
  success: boolean;
  error?: string;
}

/** Shown when the message could not be delivered; the form adds the call link. */
const NOT_DELIVERED = "We couldn't send your message.";

export async function submitContactForm(
  data: ContactFormData
): Promise<ActionResult> {
  const { name, email, message } = data;

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return { success: false, error: "All fields are required." };
  }

  const apiKey = process.env.RESEND_API_KEY;

  // Never report success for a message nobody will receive.
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set; the message was not sent.");
    return { success: false, error: NOT_DELIVERED };
  }

  const resend = new Resend(apiKey);

  try {
    // The SDK returns { data, error } instead of throwing when Resend rejects a send.
    const { error } = await resend.emails.send({
      from: "Obelisk Contact <contact@obelisk.software>",
      to: ["hello@obelisk.software"],
      replyTo: email,
      subject: `New inquiry from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        ``,
        `Message:`,
        message,
      ].join("\n"),
    });

    if (error) {
      console.error("[contact] Resend rejected the email:", error);
      return { success: false, error: NOT_DELIVERED };
    }

    return { success: true };
  } catch (err) {
    console.error("[contact] Failed to send email:", err);
    return { success: false, error: NOT_DELIVERED };
  }
}
