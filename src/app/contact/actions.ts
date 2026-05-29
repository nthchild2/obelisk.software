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

export async function submitContactForm(
  data: ContactFormData
): Promise<ActionResult> {
  const { name, email, message } = data;

  // Basic validation
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return { success: false, error: "All fields are required." };
  }

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    // Graceful fallback — log and confirm to user
    console.warn(
      "[contact] RESEND_API_KEY not set. Logging submission instead of sending email."
    );
    console.log("[contact] Submission:", { name, email, message: message.slice(0, 200) });
    return { success: true };
  }

  const resend = new Resend(apiKey);

  try {
    await resend.emails.send({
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

    return { success: true };
  } catch (err) {
    console.error("[contact] Failed to send email:", err);
    return { success: false, error: "Something went wrong. Try emailing us directly." };
  }
}
