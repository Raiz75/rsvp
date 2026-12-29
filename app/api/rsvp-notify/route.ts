import nodemailer from "nodemailer"

type NotifyBody = {
  name?: string
  age?: number
  email?: string
  seats?: number
  companions?: Array<{ name?: string; age?: number }>
  reservedAt?: string
  response?: "accepted" | "declined"
}

const WEDDING_DATE_TIME = "Sunday, February 7, 2027 at 1:00 PM"
const WEDDING_WEBSITE = "https://rsvp-puce.vercel.app/"

export async function POST(request: Request) {
  const smtpUser = process.env.SMTP_USER
  const smtpAppPassword = process.env.SMTP_APP_PASSWORD?.replace(/\s+/g, "")
  const emailTo = process.env.EMAIL_TO || smtpUser
  const emailFrom = process.env.EMAIL_FROM || `M&R Wedding <${smtpUser ?? ""}>`
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || WEDDING_WEBSITE

  if (!smtpUser || !smtpAppPassword || !emailTo) {
    return Response.json(
      { error: "Email notification is not configured." },
      { status: 500 }
    )
  }

  let body: NotifyBody

  try {
    body = (await request.json()) as NotifyBody
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 })
  }

  const name = typeof body.name === "string" ? body.name.trim() : ""
  const email = typeof body.email === "string" ? body.email.trim() : ""
  const seats = typeof body.seats === "number" ? body.seats : Number(body.seats)
  const companions = Array.isArray(body.companions)
    ? body.companions
        .map((companion) => ({
          name: typeof companion?.name === "string" ? companion.name.trim() : "",
          age:
            typeof companion?.age === "number" && Number.isFinite(companion.age)
              ? companion.age
              : undefined,
        }))
        .filter((companion) => companion.name.length > 0)
    : []
  const reservedAt =
    typeof body.reservedAt === "string" ? body.reservedAt : new Date().toISOString()
  const response = body.response === "declined" ? "declined" : "accepted"

  if (!name || !Number.isFinite(seats) || seats < 1) {
    return Response.json({ error: "Missing RSVP details." }, { status: 400 })
  }

  const reservedDate = new Date(reservedAt)
  const reservedText = Number.isNaN(reservedDate.getTime())
    ? reservedAt
    : reservedDate.toLocaleString("en-PH", {
        dateStyle: "full",
        timeStyle: "short",
        timeZone: "Asia/Manila",
      })

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: smtpUser,
      pass: smtpAppPassword,
    },
  })

  const companionLines =
    companions.length > 0
      ? companions.map((companion, index) => `${index + 1}. ${companion.name}`)
      : []

  // Admin notification
  try {
    await transporter.sendMail({
      from: emailFrom,
      to: emailTo,
      subject:
        response === "declined"
          ? `${name} declined the invitation.`
          : `${name} just confirmed attendance.`,
      text: [
        `Response: ${response === "declined" ? "Declined" : "Accepted"}`,
        `Full Name: ${name}`,
        `Seat Count: ${seats}`,
        ...(companionLines.length > 0
          ? ["", "Additional Guest Details:", ...companionLines]
          : []),
        `Timestamp: ${reservedText}`,
      ].join("\n"),
    })
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not send RSVP email."
    return Response.json({ error: message }, { status: 500 })
  }

  // Guest confirmation (only when confirmation_email is provided)
  let guestEmailSent = false
  let guestEmailError: string | undefined

  if (email && response !== "declined") {
    try {
      await transporter.sendMail({
        from: emailFrom,
        to: email,
        subject: "Thank you for confirming your attendance to M&R Wedding!",
        html: `
          <div style="font-family: Georgia, 'Times New Roman', serif; color: #12332c; line-height: 1.6; max-width: 560px; margin: 0 auto; padding: 24px;">
            <p style="font-size: 14px; letter-spacing: 0.08em; text-transform: uppercase; color: #0d6157; margin: 0 0 16px;">M&amp;R Wedding</p>
            <h1 style="font-size: 28px; font-weight: normal; margin: 0 0 20px;">Thank you for confirming your attendance!</h1>
            <p style="margin: 0 0 16px;">We’re happy to celebrate this special day with you.</p>
            <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
              <tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #e7e2d8; color: #4b5750;">Full Name</td>
                <td style="padding: 8px 0; border-bottom: 1px solid #e7e2d8; font-weight: 600;">${escapeHtml(name)}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #e7e2d8; color: #4b5750;">Seat Count</td>
                <td style="padding: 8px 0; border-bottom: 1px solid #e7e2d8; font-weight: 600;">${seats}</td>
              </tr>
              ${
                companionLines.length > 0
                  ? `<tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #e7e2d8; color: #4b5750; vertical-align: top;">Additional Guest Details</td>
                <td style="padding: 8px 0; border-bottom: 1px solid #e7e2d8; font-weight: 600;">${companionLines.map(escapeHtml).join("<br />")}</td>
              </tr>`
                  : ""
              }
              <tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #e7e2d8; color: #4b5750;">Timestamp</td>
                <td style="padding: 8px 0; border-bottom: 1px solid #e7e2d8; font-weight: 600;">${escapeHtml(reservedText)}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #e7e2d8; color: #4b5750;">Wedding Date &amp; Time</td>
                <td style="padding: 8px 0; border-bottom: 1px solid #e7e2d8; font-weight: 600;">${escapeHtml(WEDDING_DATE_TIME)}</td>
              </tr>
            </table>
            <p style="margin: 24px 0 0;">
              <a href="${escapeHtml(siteUrl)}" style="color: #0d6157; text-decoration: underline;">M&amp;R Wedding Website</a>
            </p>
          </div>
        `.trim(),
        text: [
          "Thank you for confirming your attendance to M&R Wedding!",
          "",
          `Full Name: ${name}`,
          `Seat Count: ${seats}`,
          ...(companionLines.length > 0
            ? ["", "Additional Guest Details:", ...companionLines]
            : []),
          `Timestamp: ${reservedText}`,
          `Wedding Date & Time: ${WEDDING_DATE_TIME}`,
          `M&R Wedding Website: ${siteUrl}`,
        ].join("\n"),
      })
      guestEmailSent = true
    } catch (error) {
      guestEmailError =
        error instanceof Error
          ? error.message
          : "Could not send guest confirmation email."
      console.error("Guest confirmation email failed:", error)
    }
  }

  return Response.json({ ok: true, guestEmailSent, guestEmailError })
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")
}
