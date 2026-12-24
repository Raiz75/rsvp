import { getSupabase } from "@/lib/supabase/client"

export type EntourageMember = {
  id: string
  groupName: "Bridesmaids" | "Groomsmen"
  name: string
  sortOrder: number
}

export type EntourageGroup = {
  title: "Bridesmaids" | "Groomsmen"
  names: string[]
}

type EntourageRow = {
  id: string
  group_name: string
  name: string
  sort_order: number
}

const GROUP_ORDER: EntourageGroup["title"][] = ["Bridesmaids", "Groomsmen"]

export async function getEntourage(): Promise<EntourageGroup[]> {
  const { data, error } = await getSupabase()
    .from("entourage_members")
    .select("id, group_name, name, sort_order")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true })

  if (error) {
    throw new Error(error.message || "Could not load entourage members.")
  }

  const rows = (data ?? []) as EntourageRow[]
  const grouped = new Map<EntourageGroup["title"], string[]>()

  for (const group of GROUP_ORDER) {
    grouped.set(group, [])
  }

  for (const row of rows) {
    if (row.group_name === "Bridesmaids" || row.group_name === "Groomsmen") {
      grouped.get(row.group_name)?.push(row.name)
    }
  }

  return GROUP_ORDER.map((title) => ({
    title,
    names: grouped.get(title) ?? [],
  })).filter((group) => group.names.length > 0)
}
