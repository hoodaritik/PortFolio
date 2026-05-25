import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(4),
  message: z.string().min(20),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = schema.parse(body);

    // In production: send via Resend, SendGrid, Nodemailer, etc.
    // Example with Resend (install @resend/node and set RESEND_API_KEY):
    //
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: "portfolio@yourdomain.com",
    //   to: process.env.CONTACT_EMAIL!,
    //   subject: `[Portfolio] ${data.subject}`,
    //   html: `<p>From: ${data.name} (${data.email})</p><p>${data.message}</p>`,
    // });

    console.log("Contact form submission:", data);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.issues }, { status: 400 });
    }
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
