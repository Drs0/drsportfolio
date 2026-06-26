"use server";

import nodemailer from "nodemailer";

const defaultRecipientEmail = "abderrahman.aittaaleb@drsportalweb.com";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message: string;
};

function readField(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function sendContactEmail(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const name = readField(formData, "name");
  const email = readField(formData, "email");
  const subject = readField(formData, "subject");
  const message = readField(formData, "message");
  const website = readField(formData, "website");

  if (website) {
    return {
      status: "success",
      message: "Thanks, your message has been sent.",
    };
  }

  if (!name || !email || !message) {
    return {
      status: "error",
      message: "Please fill in your name, email, and message.",
    };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      status: "error",
      message: "Please enter a valid email address.",
    };
  }

  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = Number(process.env.SMTP_PORT ?? 587);
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const recipientEmail = process.env.CONTACT_TO ?? defaultRecipientEmail;
  const smtpFrom = process.env.SMTP_FROM ?? smtpUser ?? defaultRecipientEmail;

  if (!smtpHost || !smtpUser || !smtpPass) {
    return {
      status: "error",
      message: "Email delivery is not configured yet.",
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: process.env.SMTP_SECURE === "true" || smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: smtpFrom,
      to: recipientEmail,
      replyTo: email,
      subject: subject || `Portfolio contact from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        subject ? `Subject: ${subject}` : "",
        "",
        message,
      ]
        .filter(Boolean)
        .join("\n"),
    });

    return {
      status: "success",
      message: "Thanks, your message has been sent.",
    };
  } catch (error) {
    console.error("Contact form email failed", error);

    return {
      status: "error",
      message: "Something went wrong while sending your message.",
    };
  }
}
