import express from 'express';
import nodemailer from 'nodemailer';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(express.json());
app.use(express.static(join(__dirname, 'dist/apps/web')));

const transporter = nodemailer.createTransport({
  host: 'smtp.hostinger.com',
  port: 465,
  secure: true,
  auth: {
    user: 'support@rssfms.com',
    pass: process.env.SMTP_PASSWORD,
  },
});

app.post('/api/contact', async (req, res) => {
  const { name, company, email, phone, service, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const html = `
<div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#1a1a1a">
  <div style="background:#1B2B4B;padding:24px 32px;border-radius:8px 8px 0 0">
    <h1 style="margin:0;color:#ffffff;font-size:20px">New Contact Form Submission</h1>
    <p style="margin:4px 0 0;color:#a0b4cc;font-size:14px">RSSFMS Website</p>
  </div>
  <div style="background:#f9fafb;padding:32px;border:1px solid #e5e7eb;border-top:none;border-radius:0 0 8px 8px">
    <table style="width:100%;border-collapse:collapse">
      <tr><td style="padding:8px 0;width:140px;color:#6b7280;font-size:14px;vertical-align:top">Name</td><td style="padding:8px 0;font-weight:600">${name}</td></tr>
      <tr><td style="padding:8px 0;color:#6b7280;font-size:14px;vertical-align:top">Company</td><td style="padding:8px 0">${company || '—'}</td></tr>
      <tr><td style="padding:8px 0;color:#6b7280;font-size:14px;vertical-align:top">Email</td><td style="padding:8px 0"><a href="mailto:${email}" style="color:#1B2B4B">${email}</a></td></tr>
      <tr><td style="padding:8px 0;color:#6b7280;font-size:14px;vertical-align:top">Phone</td><td style="padding:8px 0">${phone || '—'}</td></tr>
      <tr><td style="padding:8px 0;color:#6b7280;font-size:14px;vertical-align:top">Service</td><td style="padding:8px 0">${service || '—'}</td></tr>
    </table>
    <hr style="border:none;border-top:1px solid #e5e7eb;margin:20px 0"/>
    <p style="margin:0 0 8px;color:#6b7280;font-size:14px">Message</p>
    <p style="margin:0;white-space:pre-wrap;line-height:1.6">${message}</p>
    <hr style="border:none;border-top:1px solid #e5e7eb;margin:24px 0"/>
    <p style="margin:0;font-size:13px;color:#9ca3af">Reply directly to this email to respond to ${name}.</p>
  </div>
</div>`;

  try {
    await transporter.sendMail({
      from: '"RSSFMS Website" <support@rssfms.com>',
      to: 'support@rssfms.com',
      replyTo: { address: email, name },
      subject: `New enquiry from ${name}${company ? ` (${company})` : ''}`,
      html,
    });
    res.json({ success: true });
  } catch (err) {
    console.error('Mail error:', err);
    res.status(500).json({ error: 'Failed to send email' });
  }
});

// SPA fallback
app.get('*', (_req, res) => {
  res.sendFile(join(__dirname, 'dist/apps/web/index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
