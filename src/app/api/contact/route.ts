import { NextResponse } from "next/server";
import { Resend } from "resend";

export const dynamic = "force-dynamic";

const OWNER_EMAIL = "nicolas.castacardona@gmail.com";

export async function POST(request: Request) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const body = await request.json();
    const { name, email, subject, message } = body as {
      name: string;
      email: string;
      subject: string;
      message: string;
    };

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Faltan campos requeridos." },
        { status: 400 }
      );
    }

    await resend.emails.send({
      from: "NOKTA Contact <onboarding@resend.dev>",
      to:   OWNER_EMAIL,
      replyTo: email,
      subject: `[NOKTA] ${subject}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#0D0D0D;color:#F4F1EC;padding:32px;border-radius:12px;">
          <p style="font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#1EB3C3;margin:0 0 24px;">
            Nuevo mensaje — NOKTA Project
          </p>
          <h1 style="font-size:22px;margin:0 0 24px;color:#F4F1EC;">${subject}</h1>
          <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #2E3030;color:#8C8C8C;font-size:12px;width:90px;">Nombre</td>
              <td style="padding:10px 0;border-bottom:1px solid #2E3030;font-size:14px;">${name}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #2E3030;color:#8C8C8C;font-size:12px;">Correo</td>
              <td style="padding:10px 0;border-bottom:1px solid #2E3030;font-size:14px;">
                <a href="mailto:${email}" style="color:#1EB3C3;">${email}</a>
              </td>
            </tr>
          </table>
          <p style="font-size:12px;color:#8C8C8C;margin:0 0 8px;text-transform:uppercase;letter-spacing:0.1em;">Mensaje</p>
          <p style="font-size:15px;line-height:1.7;margin:0;white-space:pre-wrap;">${message}</p>
          <hr style="border:none;border-top:1px solid #2E3030;margin:32px 0;" />
          <p style="font-size:11px;color:#5B6570;margin:0;">nokta-project.vercel.app</p>
        </div>
      `,
    });

    return NextResponse.json(
      { success: true },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[contact] error:", err);
    return NextResponse.json(
      { error: "Error interno al enviar el mensaje." },
      { status: 500 }
    );
  }
}
