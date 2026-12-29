"use client"

import { Dialog } from "@base-ui/react/dialog"
import { IconCheck, IconX } from "@tabler/icons-react"
import { useState } from "react"
import { GuestPicker } from "@/components/guest-picker"
import {
  markGuestDeclined,
  markGuestRsvped,
  saveGuestCompanions,
  type Guest,
} from "@/lib/guests"

type Companion = {
  firstName: string
  lastName: string
  age: string
}

const emptyCompanion: Companion = {
  firstName: "",
  lastName: "",
  age: "",
}

const fieldClass =
  "w-full rounded-xl border border-[#12332c]/15 bg-white px-3 py-2.5 text-sm text-[#12332c] outline-none transition-colors placeholder:text-[#12332c]/35 focus-visible:border-[#0d6157]/50 focus-visible:ring-3 focus-visible:ring-[#0d6157]/15"

const labelClass =
  "text-[0.6rem] font-medium tracking-[0.16em] text-[#12332c]/60 uppercase"

const scrollClass =
  "flex-1 overflow-y-auto overscroll-contain [scrollbar-color:#12332c40_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#12332c]/20 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar]:w-1.5"

type RsvpFormProps = {
  guests: Guest[]
}

export function RsvpForm({ guests }: RsvpFormProps) {
  const [open, setOpen] = useState(false)
  const [guest, setGuest] = useState<Guest | null>(null)
  const [companions, setCompanions] = useState<Companion[]>([])
  const [age, setAge] = useState("")
  const [sendToEmail, setSendToEmail] = useState(false)
  const [email, setEmail] = useState("")
  const [response, setResponse] = useState<"accept" | "decline" | null>(null)
  const [confirmed, setConfirmed] = useState(false)
  const [declined, setDeclined] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [emailNotice, setEmailNotice] = useState<string | null>(null)
  const [rsvpedIds, setRsvpedIds] = useState<string[]>([])

  const availableGuests = guests.filter((item) => !rsvpedIds.includes(item.id))
  const companionCount = guest ? guest.seats - 1 : 0

  function reset() {
    setGuest(null)
    setCompanions([])
    setAge("")
    setSendToEmail(false)
    setEmail("")
    setResponse(null)
    setConfirmed(false)
    setDeclined(false)
    setSubmitting(false)
    setSubmitError(null)
    setEmailNotice(null)
  }

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen)
    if (nextOpen) reset()
  }

  function selectGuest(nextGuest: Guest) {
    setGuest(nextGuest)
    setCompanions(
      Array.from({ length: nextGuest.seats - 1 }, () => ({ ...emptyCompanion }))
    )
    setAge("")
    setSendToEmail(false)
    setEmail("")
    setResponse(null)
    setConfirmed(false)
    setDeclined(false)
    setSubmitError(null)
  }

  function clearGuest() {
    setGuest(null)
    setCompanions([])
    setAge("")
    setSendToEmail(false)
    setEmail("")
    setResponse(null)
    setConfirmed(false)
    setDeclined(false)
    setSubmitError(null)
  }

  function updateCompanion(
    index: number,
    field: keyof Companion,
    value: string
  ) {
    setCompanions((current) =>
      current.map((companion, position) =>
        position === index ? { ...companion, [field]: value } : companion
      )
    )
  }

  async function handleDecline() {
    if (!guest || submitting) return

    setSubmitting(true)
    setSubmitError(null)
    setResponse("decline")

    try {
      try {
        await fetch("/api/rsvp-notify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: guest.name,
            seats: guest.seats,
            response: "declined",
            reservedAt: new Date().toISOString(),
          }),
        })
      } catch (error: unknown) {
        console.error("RSVP notification failed:", error)
      }

      await markGuestDeclined(guest.id)
      setRsvpedIds((current) => [...current, guest.id])
      setDeclined(true)
    } catch (error) {
      setResponse(null)
      setSubmitError(
        error instanceof Error ? error.message : "Could not save RSVP."
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Trigger className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#0d6157] px-9 text-[0.7rem] font-medium tracking-[0.25em] text-[#f8f6f0] uppercase shadow-[0_18px_40px_-22px_rgba(13,97,87,0.9)] transition-colors outline-none select-none hover:bg-[#12332c] focus-visible:ring-3 focus-visible:ring-[#0d6157]/35 focus-visible:ring-offset-4 focus-visible:ring-offset-[#f8f6f0]">
        RSVP
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 min-h-svh bg-[#12332c]/45 backdrop-blur-[2px] transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 supports-[-webkit-touch-callout:none]:absolute" />

        <Dialog.Popup className="fixed inset-x-0 bottom-0 z-50 flex max-h-[92svh] flex-col rounded-t-3xl border border-[#12332c]/10 bg-[#f8f6f0] text-[#12332c] shadow-[0_-30px_80px_-30px_rgba(18,51,44,0.55)] transition-[opacity,translate] duration-300 ease-out outline-none data-ending-style:translate-y-6 data-ending-style:opacity-0 data-starting-style:translate-y-6 data-starting-style:opacity-0 sm:inset-x-auto sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:w-[calc(100%-3rem)] sm:max-w-lg sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-3xl sm:data-ending-style:translate-y-0 sm:data-starting-style:translate-y-0">
          <div className="flex items-start justify-between gap-4 border-b border-[#12332c]/10 px-6 pt-5 pb-4">
            <div>
              <Dialog.Title className="font-serif text-2xl font-normal">
                {confirmed
                  ? "You're on the list"
                  : declined
                    ? "Response received"
                    : "Kindly reply"}
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-xs tracking-[0.02em] text-[#4b5750]">
                {confirmed
                  ? "We can't wait to celebrate with you."
                  : declined
                    ? "Thank you for letting us know."
                    : "Please reply by January 7, 2027."}
              </Dialog.Description>
            </div>

            <Dialog.Close
              aria-label="Close"
              className="rounded-full p-2 text-[#12332c]/50 transition-colors outline-none hover:bg-[#12332c]/5 hover:text-[#12332c] focus-visible:ring-3 focus-visible:ring-[#0d6157]/25"
            >
              <IconX aria-hidden="true" className="size-4" stroke={1.75} />
            </Dialog.Close>
          </div>

          {confirmed && guest ? (
            <>
              <div className={`${scrollClass} px-6 py-8 text-center`}>
                <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#0d6157]/10 text-[#0d6157]">
                  <IconCheck aria-hidden="true" className="size-7" stroke={2} />
                </span>

                <p className="mt-5 font-serif text-xl">
                  Thank you, {guest.name}.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#4b5750]">
                  {companionCount > 0
                    ? "Your seats are reserved for:"
                    : "Your seat is reserved."}
                </p>
                {emailNotice ? (
                  <p className="mx-auto mt-4 max-w-sm rounded-xl border border-[#a23a2f]/20 bg-[#a23a2f]/5 px-4 py-3 text-xs leading-relaxed text-[#a23a2f]">
                    {emailNotice}
                  </p>
                ) : null}

                <ul className="mx-auto mt-4 max-w-xs divide-y divide-[#12332c]/10 rounded-xl border border-[#12332c]/10 bg-white text-left text-sm">
                  <li className="px-4 py-2.5 font-serif text-base">
                    {guest.name}
                  </li>
                  {companions.map((companion, index) => (
                    <li
                      key={index}
                      className="px-4 py-2.5 font-serif text-base"
                    >
                      {[companion.firstName, companion.lastName]
                        .filter(Boolean)
                        .join(" ")}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#12332c]/10 px-6 py-4">
                <Dialog.Close className="flex h-11 w-full items-center justify-center rounded-full bg-[#0d6157] text-[0.7rem] font-medium tracking-[0.25em] text-[#f8f6f0] uppercase transition-colors outline-none hover:bg-[#12332c] focus-visible:ring-3 focus-visible:ring-[#0d6157]/35">
                  Done
                </Dialog.Close>
              </div>
            </>
          ) : declined && guest ? (
            <>
              <div className={`${scrollClass} px-6 py-8 text-center`}>
                <p className="font-serif text-xl">Thank you, {guest.name}.</p>
                <p className="mt-2 text-sm leading-relaxed text-[#4b5750]">
                  We’ve noted that you won’t be able to attend.
                </p>
              </div>

              <div className="border-t border-[#12332c]/10 px-6 py-4">
                <Dialog.Close className="flex h-11 w-full items-center justify-center rounded-full bg-[#0d6157] text-[0.7rem] font-medium tracking-[0.25em] text-[#f8f6f0] uppercase transition-colors outline-none hover:bg-[#12332c] focus-visible:ring-3 focus-visible:ring-[#0d6157]/35">
                  Done
                </Dialog.Close>
              </div>
            </>
          ) : (
            <form
              onSubmit={async (event) => {
                event.preventDefault()
                if (!guest || submitting || response !== "accept") return

                setSubmitting(true)
                setSubmitError(null)

                try {
                  try {
                    const notifyRes = await fetch("/api/rsvp-notify", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        name: guest.name,
                        age: age ? Number(age) : undefined,
                        email: sendToEmail ? email : undefined,
                        seats: guest.seats,
                        response: "accepted",
                        companions: companions.map((companion) => ({
                          name: [companion.firstName, companion.lastName]
                            .filter(Boolean)
                            .join(" ")
                            .trim(),
                          age: companion.age ? Number(companion.age) : undefined,
                        })),
                        reservedAt: new Date().toISOString(),
                      }),
                    })
                    const notify = (await notifyRes.json().catch(() => null)) as
                      | { error?: string; guestEmailSent?: boolean; guestEmailError?: string }
                      | null

                    if (!notifyRes.ok) {
                      setEmailNotice(
                        notify?.error || "RSVP email could not be sent."
                      )
                    } else if (sendToEmail && notify?.guestEmailSent === false) {
                      setEmailNotice(
                        notify.guestEmailError ||
                          "Your RSVP was saved, but the confirmation email could not be sent."
                      )
                    }
                  } catch (error: unknown) {
                    console.error("RSVP notification failed:", error)
                    setEmailNotice("RSVP email could not be sent.")
                  }

                  await markGuestRsvped(guest.id, {
                    age: age ? Number(age) : undefined,
                    confirmationEmail: sendToEmail ? email : undefined,
                  })
                  await saveGuestCompanions(
                    guest.id,
                    companions.map((companion) => ({
                      firstName: companion.firstName.trim(),
                      lastName: companion.lastName.trim(),
                      age: companion.age ? Number(companion.age) : undefined,
                    }))
                  )
                  setRsvpedIds((current) => [...current, guest.id])

                  setConfirmed(true)
                } catch (error) {
                  setSubmitError(
                    error instanceof Error
                      ? error.message
                      : "Could not save RSVP."
                  )
                } finally {
                  setSubmitting(false)
                }
              }}
              className="flex min-h-0 flex-1 flex-col"
            >
              <div className={`${scrollClass} px-6 py-5`}>
                {guest ? (
                  <>
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-[#0d6157]/25 bg-white px-4 py-3">
                      <div>
                        <p className="font-serif text-lg leading-tight">
                          {guest.name}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={clearGuest}
                        className="rounded-full px-3 py-1.5 text-[0.65rem] font-medium tracking-[0.18em] text-[#0d6157] uppercase underline-offset-4 transition-colors outline-none hover:bg-[#0d6157]/5 hover:underline focus-visible:ring-3 focus-visible:ring-[#0d6157]/25"
                      >
                        Change
                      </button>
                    </div>

                    <div className="mt-6 rounded-xl border border-[#a8874a]/20 bg-[#a8874a]/6 px-4 py-5 text-center">
                      <p className="text-[0.65rem] leading-relaxed tracking-[0.12em] text-[#4b5750] uppercase">
                        Because we are keeping our celebration intimate, we have
                        strictly reserved
                      </p>
                      <p className="mt-3 font-serif text-4xl text-[#12332c]">
                        {guest.seats}
                      </p>
                      <p className="mt-1 text-[0.65rem] font-medium tracking-[0.2em] text-[#0d6157]/80 uppercase">
                        {guest.seats === 1 ? "Seat" : "Seats"}
                      </p>
                      <p className="mt-1 text-[0.65rem] font-medium tracking-[0.2em] text-[#4b5750]/80 uppercase">
                        exclusively for you.
                      </p>
                      <p className="mt-3 text-[0.65rem] leading-relaxed tracking-[0.12em] text-[#4b5750] uppercase">
                        We appreciate your understanding in not bringing
                        additional guests beyond your reserved seat/s.
                      </p>
                    </div>

                    {response === null ? (
                      <div className="mt-6">
                        <p className="text-center text-[0.65rem] font-medium tracking-[0.3em] text-[#0d6157]/80 uppercase">
                          Will you be joining us?
                        </p>
                        <div className="mt-4 grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => setResponse("accept")}
                            className="flex h-11 items-center justify-center rounded-full bg-[#0d6157] px-4 text-[0.65rem] font-medium tracking-[0.18em] text-[#f8f6f0] uppercase transition-colors outline-none hover:bg-[#12332c] focus-visible:ring-3 focus-visible:ring-[#0d6157]/35"
                          >
                            Joyfully Accept
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              void handleDecline()
                            }}
                            disabled={submitting}
                            className="flex h-11 items-center justify-center rounded-full border border-[#12332c]/20 bg-white px-4 text-[0.65rem] font-medium tracking-[0.18em] text-[#12332c]/75 uppercase transition-colors outline-none hover:border-[#12332c]/35 hover:bg-[#12332c]/5 focus-visible:ring-3 focus-visible:ring-[#0d6157]/20 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            {submitting ? "Sending..." : "Respectfully Decline"}
                          </button>
                        </div>
                      </div>
                    ) : response === "accept" ? (
                      <>
                        <div className="mt-5">
                          <label className="block">
                            <span className={labelClass}>Your Age </span>
                            <input
                              type="number"
                              min={1}
                              max={99}
                              required
                              inputMode="numeric"
                              value={age}
                              onChange={(event) =>
                                setAge(event.target.value.slice(0, 2))
                              }
                              className={`${fieldClass} mt-1.5 max-w-32`}
                              placeholder="Age"
                            />
                          </label>
                        </div>

                        {companionCount > 0 ? (
                          <div className="mt-6">
                            <p className="text-[0.65rem] font-medium tracking-[0.3em] text-[#0d6157]/80 uppercase">
                              {companionCount === 1
                                ? "Additional Guest"
                                : "Additional Guests"}
                            </p>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#4b5750]">
                              You have {guest.seats} seats in total. Please provide the
                              details of the{" "}
                              {companionCount === 1 ? "person" : "people"} accompanying
                              you.
                            </p>

                            <div className="mt-4 space-y-5">
                              {companions.map((companion, index) => (
                                <fieldset
                                  key={index}
                                  className="rounded-xl border border-[#12332c]/10 bg-white/60 p-4"
                                >
                                  <legend className="px-1 text-[0.6rem] font-medium tracking-[0.22em] text-[#0d6157]/80 uppercase">
                                    {companionCount === 1
                                      ? "Additional Guest"
                                      : `Additional Guest ${index + 1}`}
                                  </legend>

                                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                                    <label className="block">
                                      <span className={labelClass}>First Name</span>
                                      <input
                                        type="text"
                                        required
                                        autoComplete="given-name"
                                        value={companion.firstName}
                                        onChange={(event) =>
                                          updateCompanion(
                                            index,
                                            "firstName",
                                            event.target.value.toUpperCase()
                                          )
                                        }
                                        className={`${fieldClass} mt-1.5 uppercase`}
                                        placeholder="First name"
                                      />
                                    </label>

                                    <label className="block">
                                      <span className={labelClass}>Last Name</span>
                                      <input
                                        type="text"
                                        required
                                        autoComplete="family-name"
                                        value={companion.lastName}
                                        onChange={(event) =>
                                          updateCompanion(
                                            index,
                                            "lastName",
                                            event.target.value.toUpperCase()
                                          )
                                        }
                                        className={`${fieldClass} mt-1.5 uppercase`}
                                        placeholder="Last name"
                                      />
                                    </label>
                                  </div>

                                  <label className="mt-3 block max-w-32">
                                    <span className={labelClass}>Age</span>
                                    <input
                                      type="number"
                                      min={1}
                                      max={99}
                                      required
                                      inputMode="numeric"
                                      value={companion.age}
                                      onChange={(event) =>
                                        updateCompanion(
                                          index,
                                          "age",
                                          event.target.value.slice(0, 2)
                                        )
                                      }
                                      className={`${fieldClass} mt-1.5`}
                                      placeholder="Age"
                                    />
                                  </label>
                                </fieldset>
                              ))}
                            </div>
                          </div>
                        ) : null}

                        <div className="mt-6 rounded-xl border border-[#12332c]/10 bg-white/60 p-4">
                          <label className="flex items-start gap-3 text-sm text-[#12332c]">
                            <input
                              type="checkbox"
                              checked={sendToEmail}
                              onChange={(event) => {
                                const checked = event.target.checked
                                setSendToEmail(checked)
                                if (!checked) setEmail("")
                              }}
                              className="mt-0.5 size-4 rounded border-[#12332c]/25 accent-[#0d6157]"
                            />
                            <span>Send confirmation to my email</span>
                          </label>

                          {sendToEmail ? (
                            <label className="mt-4 block">
                              <span className={labelClass}>Email address</span>
                              <input
                                type="email"
                                required={sendToEmail}
                                autoComplete="email"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                pattern="^[^\s@]+@[^\s@]+\.[^\s@]{2,}$"
                                title="Please enter a valid email address (e.g. you@gmail.com)"
                                className={`${fieldClass} mt-1.5`}
                                placeholder="you@example.com"
                              />
                            </label>
                          ) : null}
                        </div>
                      </>
                    ) : null}
                  </>
                ) : (
                  <>
                    <GuestPicker guests={availableGuests} onSelect={selectGuest} />
                    <p className="mt-4 text-center text-[0.7rem] text-[#4b5750]">
                      Select the name your invitation was addressed to.
                    </p>
                  </>
                )}
              </div>

              <div className="border-t border-[#12332c]/10 px-6 py-4">
                {submitError ? (
                  <p
                    role="alert"
                    className="mb-3 text-center text-xs text-[#a23a2f]"
                  >
                    {submitError}
                  </p>
                ) : null}
                {guest && response === null ? (
                  <p className="text-center text-[0.7rem] text-[#4b5750]">
                    Please choose whether you can attend.
                  </p>
                ) : guest && response === "decline" ? (
                  <button
                    type="button"
                    disabled
                    className="flex h-11 w-full items-center justify-center rounded-full bg-[#0d6157] text-[0.7rem] font-medium tracking-[0.25em] text-[#f8f6f0] uppercase opacity-40"
                  >
                    {submitting ? "Sending..." : "Response sent"}
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!guest || response !== "accept" || submitting}
                    className="flex h-11 w-full items-center justify-center rounded-full bg-[#0d6157] text-[0.7rem] font-medium tracking-[0.25em] text-[#f8f6f0] uppercase transition-colors outline-none hover:bg-[#12332c] focus-visible:ring-3 focus-visible:ring-[#0d6157]/35 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {submitting ? "Confirming..." : "Confirm RSVP"}
                  </button>
                )}
              </div>
            </form>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
