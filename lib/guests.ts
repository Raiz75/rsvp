import { getSupabase } from "@/lib/supabase/client"

export type Guest = {
  id: string
  name: string
  role: "Bridesmaids" | "Groomsmen"
  /** Total seats reserved for this guest, including the guest themselves. */
  seats: number
}

type GuestRow = {
  id: string
  name: string
  group_name: string
  seats: number
}

export async function getGuests(): Promise<Guest[]> {
  const { data, error } = await getSupabase()
    .from("entourage_members")
    .select("id, name, group_name, seats")
    .is("rsvped_at", null)
    .order("name", { ascending: true })

  if (error) {
    throw new Error(error.message || "Could not load guest list.")
  }

  return ((data ?? []) as GuestRow[]).map((row) => ({
    id: row.id,
    name: row.name,
    role: row.group_name as Guest["role"],
    seats: row.seats,
  }))
}

export async function markGuestRsvped(guestId: string): Promise<void> {
  const { error } = await getSupabase()
    .from("entourage_members")
    .update({ rsvped_at: new Date().toISOString() })
    .eq("id", guestId)
    .is("rsvped_at", null)

  if (error) {
    throw new Error(error.message || "Could not save RSVP.")
  }
}
