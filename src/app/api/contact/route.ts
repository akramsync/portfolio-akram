import sgMail from "@sendgrid/mail";
import { NextRequest, NextResponse } from "next/server";

// Initialize SendGrid with API key
sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

export async function POST(request: NextRequest) {
  try {
    const { name, email, subject, message } = await request.json();

    // Validation
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Email to you (admin)
    const adminEmail = {
      to: "akram@tbolba.com",
      from: "akram@tbolba.com", // Use verified email
      subject: `New Contact Form Submission: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9; border-radius: 8px;">
          <h2 style="color: #1a1a1a; border-bottom: 2px solid #22c55e; padding-bottom: 10px;">
            New Message from Contact Form
          </h2>
          
          <div style="background: white; padding: 20px; border-radius: 6px; margin: 20px 0;">
            <p><strong style="color: #22c55e;">Name:</strong> ${name}</p>
            <p><strong style="color: #22c55e;">Email:</strong> ${email}</p>
            <p><strong style="color: #22c55e;">Subject:</strong> ${subject}</p>
            
            <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #eee;">
              <p><strong style="color: #22c55e;">Message:</strong></p>
              <p style="white-space: pre-wrap; color: #333;">${message}</p>
            </div>
          </div>

          <div style="background: #f0fdf4; padding: 15px; border-radius: 6px; border-left: 4px solid #22c55e; margin-top: 20px;">
            <p style="margin: 0; color: #166534; font-size: 12px;">
              📧 Reply to: <a href="mailto:${email}" style="color: #22c55e; text-decoration: none;">${email}</a>
            </p>
          </div>
        </div>
      `,
    };

    // Confirmation email to user
    const userEmail = {
      to: email,
      from: "akram@tbolba.com",
      subject: "Re: Your Message Has Been Received",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9; border-radius: 8px;">
          <h2 style="color: #1a1a1a; border-bottom: 2px solid #22c55e; padding-bottom: 10px;">
            Thanks for reaching out! 
          </h2>
          
          <p style="color: #333; line-height: 1.6;">
            Hi ${name},
          </p>

          <p style="color: #333; line-height: 1.6;">
            I received your message and appreciate you taking the time to contact me. I'll get back to you as soon as possible, usually within 24 hours.
          </p>

          <div style="background: white; padding: 20px; border-radius: 6px; margin: 20px 0; border-left: 4px solid #22c55e;">
            <p style="margin: 0 0 10px 0; color: #666;"><strong>Your message subject:</strong></p>
            <p style="margin: 0; color: #1a1a1a; font-size: 16px;">${subject}</p>
          </div>

          <p style="color: #333; line-height: 1.6;">
            In the meantime, feel free to check out my projects on GitHub or connect with me on LinkedIn to see what I'm working on.
          </p>

          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;">
            <p style="color: #666; font-size: 12px; margin: 0;">
              Best regards,<br>
              <strong style="color: #22c55e;">Akram Ben Ali</strong><br>
              Software Engineer<br>
              <a href="https://akram.dev" style="color: #22c55e; text-decoration: none;">akram.dev</a>
            </p>
          </div>
        </div>
      `,
    };

    // Send both emails in parallel
    await Promise.all([
      sgMail.send(adminEmail),
      sgMail.send(userEmail),
    ]);

    return NextResponse.json(
      { success: true, message: "Email sent successfully!" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("SendGrid Error:", error);
    if (error.response && error.response.body) {
      console.error("SendGrid Response Body:", error.response.body);
    }

    const errorMessage =
      error.response?.body?.errors?.[0]?.message ||
      error.message ||
      "Failed to send email";

    return NextResponse.json(
      {
        error: errorMessage,
        details: process.env.NODE_ENV === "development" ? error.response?.body || error : undefined,
      },
      { status: error.code === 403 ? 403 : 500 }
    );
  }
}
