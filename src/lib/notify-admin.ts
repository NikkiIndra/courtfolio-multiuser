export async function notifyAdminNewRegistration(input: {
  fullName: string;
  email: string;
  headline?: string;
  slug: string;
}): Promise<{ delivered: boolean; channel: string }> {
  const adminEmail =
    process.env.ADMIN_NOTIFY_EMAIL || "nikkiindrasyaputra@gmail.com";
  const resendKey = process.env.RESEND_API_KEY;
  const webhookUrl = process.env.ADMIN_WEBHOOK_URL;

  const subject = `[Portfolio Admin] Pendaftaran Akun Baru: ${input.fullName}`;
  const html = `
    <div style="font-family: sans-serif; line-height: 1.6; color: #1A1A1A;">
      <h2>Permintaan Akun Baru Menunggu Persetujuan</h2>
      <p>Ada pengguna baru yang mendaftar di website portofolio Anda dan menunggu untuk di-accept:</p>
      <ul>
        <li><strong>Nama:</strong> ${input.fullName}</li>
        <li><strong>Email:</strong> ${input.email}</li>
        <li><strong>Bidang/Peran:</strong> ${input.headline || "-"}</li>
        <li><strong>Slug Portofolio:</strong> /u/${input.slug}</li>
      </ul>
      <p>Silakan login ke halaman <strong>/admin</strong> menggunakan akun Anda (${adminEmail}) lalu buka tab <strong>Persetujuan Akun</strong> untuk menyetujui (Accept) atau menolak pendaftaran ini.</p>
    </div>
  `;

  if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.RESEND_FROM_EMAIL ||
            "Portfolio Studio <onboarding@resend.dev>",
          to: [adminEmail],
          subject,
          html,
        }),
      });
      if (res.ok) {
        return { delivered: true, channel: "resend" };
      }
    } catch (err) {
      console.error("Resend notification error:", err);
    }
  }

  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: adminEmail,
          subject,
          applicant: input,
        }),
      });
      if (res.ok) {
        return { delivered: true, channel: "webhook" };
      }
    } catch (err) {
      console.error("Webhook notification error:", err);
    }
  }

  console.info(
    `[Admin Notification Pending] Target=${adminEmail} | Applicant=${input.fullName} <${input.email}>`
  );
  return { delivered: false, channel: "server-log" };
}
