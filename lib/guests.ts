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

export async function saveGuestCompanions(
  guestId: string,
  companions: Array<{ name: string; age: number | undefined }>
): Promise<void> {
  if (companions.length === 0) return

  const { error } = await getSupabase().from("guest_companions").insert(
    companions.map((companion) => ({
      guest_id: guestId,
      name: companion.name,
      age: companion.age ?? null,
    }))
  )

  if (error) {
    throw new Error(error.message || "Could not save guest companions.")
  }
}
