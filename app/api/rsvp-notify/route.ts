import { Resend } from "resend"

type NotifyBody = {
  name?: string
  seats?: number
  reservedAt?: string
}

export async function POST(request: Request) {
  const emailTo = process.env.EMAIL_TO
  const apiKey = process.env.RESEND_API_KEY
  const emailFrom = process.env.EMAIL_FROM || "RSVP <onboarding@resend.dev>"

  if (!emailTo || !apiKey) {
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
  const seats = typeof body.seats === "number" ? body.seats : Number(body.seats)
  const reservedAt =
    typeof body.reservedAt === "string" ? body.reservedAt : new Date().toISOString()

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

  const resend = new Resend(apiKey)
  const { error } = await resend.emails.send({
    from: emailFrom,
    to: emailTo,
    subject: `New RSVP: ${name}`,
    text: [
      "New RSVP confirmed",
      "",
      `Name: ${name}`,
      `Seats: ${seats}`,
      `Reserved at: ${reservedText}`,
    ].join("\n"),
  })

  if (error) {
    return Response.json(
      { error: error.message || "Could not send RSVP email." },
      { status: 500 }
    )
  }

  return Response.json({ ok: true })
}
