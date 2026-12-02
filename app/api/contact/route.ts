import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { EmailTemplate } from "@/components/templates/contact";

import { contactSchema } from "@/lib/contact-validation";
import {
  getClientIp,
  acquireContactLock,
  markContactSuccess,
  releaseContactLock,
} from "@/lib/upstash/rate-limit";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide valid contact details.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const ip = getClientIp(req);

    if (!ip) {
      return NextResponse.json(
        { success: false, message: "Unable to identify request." },
        { status: 400 },
      );
    }

    const lock = await acquireContactLock(ip);

    if (!lock.allowed) {
      const isCooldown = lock.reason === "cooldown";

      return NextResponse.json(
        {
          success: false,
          message: isCooldown
            ? "You can send another message after one hour."
            : "Your previous submission is being processed.",
          ...(isCooldown && {
            retryAfter: lock.retryAfter,
          }),
        },
        {
          status: 429,
          headers: isCooldown ? { "Retry-After": String(lock.retryAfter) } : {},
        },
      );
    }

    try {
      const { name, email, message } = parsed.data;

      if (!process.env.RESEND_API_KEY || !process.env.FORM_SEND_EMAIL) {
        throw new Error("Email service is not configured.");
      }

      const resend = new Resend(process.env.RESEND_API_KEY);

      const { data, error } = await resend.emails.send({
        from: `Portfolio Contact Form <${process.env.FORM_SEND_EMAIL}>`,
        to: [process.env.CONTACT_RECEIVER_EMAIL!],
        subject: "Contact Form Submission",
        html: EmailTemplate({ name, email, message }),
      });

      if (error || !data?.id) {
        return NextResponse.json(
          {
            success: false,
            message: "Unable to send your message. Please try again.",
          },
          { status: 502 },
        );
      }

      await markContactSuccess(lock.identifier);

      return NextResponse.json({
        success: true,
        message: "Message submitted successfully.",
      });
    } finally {
      await releaseContactLock(lock.lockKey, lock.token);
    }
  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again later.",
      },
      { status: 500 },
    );
  }
}
