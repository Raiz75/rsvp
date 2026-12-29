import { getSupabase } from "@/lib/supabase/client"

export type GuestRole =
  | "Bridesmaid"
  | "Groomsman"
  | "Best Man"
  | "Maid of Honor"
  | "Guest"
  | "Ninang"
  | "Ninong"

export type Guest = {
  id: string
  firstname: string
  lastname: string
  name: string
  role: GuestRole
  /** Total seats reserved for this guest, including the guest themselves. */
  seats: number
}

type GuestRow = {
  id: string
  role: string
  firstname: string
  lastname: string
  seat_count: number
}

export async function getGuests(): Promise<Guest[]> {
  const { data, error } = await getSupabase()
    .from("guests")
    .select("id, role, firstname, lastname, seat_count")
    .is("rsvped_at", null)
    .order("lastname", { ascending: true })
    .order("firstname", { ascending: true })

  if (error) {
    throw new Error(error.message || "Could not load guest list.")
  }

  return ((data ?? []) as GuestRow[]).map((row) => ({
    id: row.id,
    firstname: row.firstname,
    lastname: row.lastname,
    name: `${row.firstname} ${row.lastname}`.trim(),
    role: row.role as GuestRole,
    seats: row.seat_count,
  }))
}

export async function markGuestRsvped(
  guestId: string,
  details: { age?: number; confirmationEmail?: string }
): Promise<void> {
  const { error } = await getSupabase()
    .from("guests")
    .update({
      age: details.age ?? null,
      confirmation_email: details.confirmationEmail ?? null,
      rsvped_at: new Date().toISOString(),
    })
    .eq("id", guestId)
    .is("rsvped_at", null)

  if (error) {
    throw new Error(error.message || "Could not save RSVP.")
  }
}

export async function markGuestDeclined(guestId: string): Promise<void> {
  const { error } = await getSupabase()
    .from("guests")
    .update({
      rsvped_at: new Date().toISOString(),
    })
    .eq("id", guestId)
    .is("rsvped_at", null)

  if (error) {
    throw new Error(error.message || "Could not save RSVP.")
  }
}

export async function saveGuestCompanions(
  guestId: string,
  companions: Array<{ firstName: string; lastName: string; age: number | undefined }>
): Promise<void> {
  if (companions.length === 0) return

  const { error } = await getSupabase().from("guest_companions").insert(
    companions.map((companion) => ({
      guest_id: guestId,
      firstname: companion.firstName,
      lastname: companion.lastName,
      age: companion.age ?? null,
    }))
  )

  if (error) {
    throw new Error(error.message || "Could not save guest companions.")
  }
}

type GuestExportRowRecord = {
  id: string
  firstname: string
  lastname: string
  age: number | null
}

type CompanionExportRowRecord = {
  guest_id: string
  firstname: string
  lastname: string
  age: number | null
  created_at: string
}

export type GuestExportRow = {
  firstName: string
  lastName: string
  age: number | null
  nationality: string
}

export async function getGuestExportRows(): Promise<GuestExportRow[]> {
  const supabase = getSupabase()

  const [guestsRes, companionsRes] = await Promise.all([
    supabase
      .from("guests")
      .select("id, firstname, lastname, age")
      .not("rsvped_at", "is", null)
      .order("lastname", { ascending: true })
      .order("firstname", { ascending: true })
      .order("created_at", { ascending: true }),
    supabase
      .from("guest_companions")
      .select("guest_id, firstname, lastname, age, created_at")
      .order("created_at", { ascending: true }),
  ])

  if (guestsRes.error) {
    throw new Error(guestsRes.error.message || "Could not load guests for export.")
  }
  if (companionsRes.error) {
    throw new Error(
      companionsRes.error.message || "Could not load guest companions for export."
    )
  }

  const guests = (guestsRes.data ?? []) as GuestExportRowRecord[]
  const companions = (companionsRes.data ?? []) as CompanionExportRowRecord[]
  const reservedGuestIds = new Set(guests.map((guest) => guest.id))

  const companionsByGuest = new Map<string, CompanionExportRowRecord[]>()
  for (const companion of companions) {
    if (!reservedGuestIds.has(companion.guest_id)) continue
    const list = companionsByGuest.get(companion.guest_id) ?? []
    list.push(companion)
    companionsByGuest.set(companion.guest_id, list)
  }

  const rows: GuestExportRow[] = []
  for (const guest of guests) {
    rows.push({
      firstName: guest.firstname,
      lastName: guest.lastname,
      age: guest.age ?? null,
      nationality: "FILIPINO",
    })

    for (const companion of companionsByGuest.get(guest.id) ?? []) {
      rows.push({
        firstName: companion.firstname,
        lastName: companion.lastname,
        age: companion.age ?? null,
        nationality: "FILIPINO",
      })
    }
  }

  return rows
}
