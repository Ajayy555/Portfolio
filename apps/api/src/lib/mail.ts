import nodemailer from "nodemailer";
import { env } from "../env.js";

let transporter: nodemailer.Transporter | null = null;

function getTransporter() {
  if (transporter) return transporter;
  
  console.log("[mail] Initializing SMTP. Checking env vars...");
  console.log(`[mail] SMTP_HOST: ${env.SMTP_HOST ? "SET" : "MISSING"}`);
  console.log(`[mail] SMTP_USER: ${env.SMTP_USER ? "SET" : "MISSING"}`);
  console.log(`[mail] SMTP_PASS: ${env.SMTP_PASS ? "SET" : "MISSING"}`);
  console.log(`[mail] NOTIFICATION_EMAIL: ${env.NOTIFICATION_EMAIL ? "SET" : "MISSING"}`);

  if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS) {
    console.warn("[mail] One or more SMTP environment variables are missing. Aborting mailer setup.");
    return null;
  }

  transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_PORT === 465,
    auth: {
      user: env.SMTP_USER,
      pass: env.SMTP_PASS
    },
    // Force IPv4 to prevent ENETUNREACH on platforms like Render that lack IPv6 configuration
    family: 4
  } as any);

  return transporter;
}

interface LeadNotification {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  need_summary?: string;
  source?: string;
}

export async function sendLeadNotification(lead: LeadNotification): Promise<boolean> {
  const mail = getTransporter();
  const to = env.NOTIFICATION_EMAIL;

  if (!mail || !to) {
    console.log("[mail] SMTP not configured — skipping lead notification.");
    return false;
  }

  const subject = `🔔 New Portfolio Lead: ${lead.name ?? "Anonymous"}`;

  const html = `
    <div style="font-family: 'Inter', Arial, sans-serif; max-width: 560px; margin: 0 auto; background: #0a0d1f; color: #e0e0e0; padding: 32px; border: 1px solid #1a1e35;">
      <h2 style="color: #4de9ff; margin: 0 0 24px; font-size: 20px;">New Lead from Portfolio</h2>
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #1a1e35; color: #888; width: 120px; font-size: 13px;">Name</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #1a1e35; font-size: 14px;">${lead.name ?? "—"}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #1a1e35; color: #888; font-size: 13px;">Email</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #1a1e35; font-size: 14px;"><a href="mailto:${lead.email}" style="color: #4de9ff;">${lead.email ?? "—"}</a></td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #1a1e35; color: #888; font-size: 13px;">Phone</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #1a1e35; font-size: 14px;">${lead.phone ?? "—"}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #1a1e35; color: #888; font-size: 13px;">Company</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #1a1e35; font-size: 14px;">${lead.company ?? "—"}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #1a1e35; color: #888; font-size: 13px;">Source</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #1a1e35; font-size: 14px;">${lead.source ?? "portfolio_contact"}</td>
        </tr>
      </table>
      <div style="margin-top: 20px; padding: 16px; background: #0f1229; border: 1px solid #1a1e35;">
        <p style="margin: 0 0 6px; color: #888; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Message</p>
        <p style="margin: 0; font-size: 14px; line-height: 1.6;">${lead.need_summary ?? "No message provided."}</p>
      </div>
      <p style="margin: 24px 0 0; font-size: 11px; color: #555;">Sent from your Portfolio AI · ${new Date().toISOString()}</p>
    </div>
  `;

  try {
    await mail.sendMail({
      from: `"Portfolio AI" <${env.SMTP_USER}>`,
      to,
      subject,
      html
    });
    console.log(`[mail] Lead notification sent to ${to}`);
    return true;
  } catch (error) {
    console.error("[mail] FATAL: Failed to send lead notification. Reason:");
    console.error(error);
    return false;
  }
}
