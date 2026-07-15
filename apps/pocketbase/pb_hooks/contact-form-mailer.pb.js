/// <reference path="../pb_data/types.d.ts" />

onRecordCreate((e) => {
  const record = e.record;

  const name    = record.get("name")    || "";
  const company = record.get("company") || "";
  const email   = record.get("email")   || "";
  const phone   = record.get("phone")   || "";
  const service = record.get("service") || "";
  const message = record.get("message") || "";
  const created = record.get("created") || new Date().toISOString();

  const html = `
<div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#1a1a1a">
  <div style="background:#1B2B4B;padding:24px 32px;border-radius:8px 8px 0 0">
    <h1 style="margin:0;color:#ffffff;font-size:20px">New Contact Form Submission</h1>
    <p style="margin:4px 0 0;color:#a0b4cc;font-size:14px">RSSFMS Website — ${created}</p>
  </div>
  <div style="background:#f9fafb;padding:32px;border:1px solid #e5e7eb;border-top:none;border-radius:0 0 8px 8px">
    <table style="width:100%;border-collapse:collapse">
      <tr><td style="padding:8px 0;width:140px;color:#6b7280;font-size:14px;vertical-align:top">Name</td><td style="padding:8px 0;font-weight:600">${name}</td></tr>
      <tr><td style="padding:8px 0;color:#6b7280;font-size:14px;vertical-align:top">Company</td><td style="padding:8px 0">${company}</td></tr>
      <tr><td style="padding:8px 0;color:#6b7280;font-size:14px;vertical-align:top">Email</td><td style="padding:8px 0"><a href="mailto:${email}" style="color:#1B2B4B">${email}</a></td></tr>
      <tr><td style="padding:8px 0;color:#6b7280;font-size:14px;vertical-align:top">Phone</td><td style="padding:8px 0">${phone}</td></tr>
      <tr><td style="padding:8px 0;color:#6b7280;font-size:14px;vertical-align:top">Service</td><td style="padding:8px 0">${service}</td></tr>
    </table>
    <hr style="border:none;border-top:1px solid #e5e7eb;margin:20px 0"/>
    <p style="margin:0 0 8px;color:#6b7280;font-size:14px">Message</p>
    <p style="margin:0;white-space:pre-wrap;line-height:1.6">${message}</p>
    <hr style="border:none;border-top:1px solid #e5e7eb;margin:24px 0"/>
    <p style="margin:0;font-size:13px;color:#9ca3af">Reply directly to this email to respond to ${name}.</p>
  </div>
</div>`;

  const mail = $app.newMailClient();
  mail.send({
    from: {
      address: $app.settings().meta.senderAddress || "noreply@rssfms.com",
      name:    "RSSFMS Website",
    },
    to: [{ address: "support@rssfms.com" }],
    replyTo: { address: email, name: name },
    subject: `New enquiry from ${name}${company ? " (" + company + ")" : ""}`,
    html: html,
  });

  e.next();
}, "contact_submissions");
