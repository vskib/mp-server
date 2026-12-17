// Emails contact-form messages through Resend's HTTPS API (Render's free tier blocks SMTP).
// With the onboarding@resend.dev sender, Resend only delivers to the address you signed up with.
export async function sendMessage({ name, email, subject, message }) {
  const { RESEND_API_KEY, CONTACT_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL)
    throw new Error("RESEND_API_KEY or CONTACT_TO_EMAIL is not set");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Portfolio <onboarding@resend.dev>",
      to: [CONTACT_TO_EMAIL],
      reply_to: email,
      subject: `[Portfolio] ${subject.replace(/\s+/g, " ")}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    }),
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok)
    throw new Error(`Resend responded ${res.status}: ${(await res.text()).slice(0, 300)}`);
}
