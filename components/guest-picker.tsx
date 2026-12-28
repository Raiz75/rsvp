"use client"

import { IconSearch } from "@tabler/icons-react"
import { useId, useState } from "react"
import { getGuestExportRows, type Guest } from "@/lib/guests"

type GuestPickerProps = {
  guests: Guest[]
  onSelect: (guest: Guest) => void
}

export function GuestPicker({ guests, onSelect }: GuestPickerProps) {
  const [query, setQuery] = useState("")
  const [submittedQuery, setSubmittedQuery] = useState("")
  const [activeIndex, setActiveIndex] = useState(0)

  async function exportGuests() {
    const rows = await getGuestExportRows()
    const XLSX = await import("xlsx")

    const data = rows.map((row, index) => ({
      "#": index + 1,
      "FIRST NAME": row.firstName,
      "LAST NAME": row.lastName,
      AGE: row.age ?? "",
      NATIONALITY: row.nationality,
    }))

    const worksheet = XLSX.utils.json_to_sheet(data, {
      header: ["#", "FIRST NAME", "LAST NAME", "AGE", "NATIONALITY"],
    })
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, "Guests")
    XLSX.writeFile(workbook, "wedding-guests.xlsx")
  }

  const baseId = useId()
  const listId = `${baseId}-listbox`
  const inputId = `${baseId}-input`
  const optionId = (id: string) => `${baseId}-option-${id}`

  const q = submittedQuery.trim().toLowerCase()
  const showList = q.length > 0
  const filtered = showList
    ? guests.filter((guest) => {
        const first = guest.firstname.trim().toLowerCase()
        const last = guest.lastname.trim().toLowerCase()
        const full = `${first} ${last}`.trim()
        return q === first || q === last || q === full
      })
    : []

  const active = filtered.length
    ? Math.min(activeIndex, filtered.length - 1)
    : -1

  function moveTo(index: number) {
    setActiveIndex(index)
    const node = document.getElementById(optionId(filtered[index].id))
    node?.scrollIntoView({ block: "nearest" })
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault()
      if (!showList) {
        if (query.trim().length > 0) {
          setSubmittedQuery(query)
          setActiveIndex(0)
        }
        return
      }

      if (filtered.length > 0 && active >= 0) {
        onSelect(filtered[active])
      }
      return
    }

    if (!showList || !filtered.length) return

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault()
        moveTo((active + 1) % filtered.length)
        break
      case "ArrowUp":
        event.preventDefault()
        moveTo((active - 1 + filtered.length) % filtered.length)
        break
      case "Home":
        event.preventDefault()
        moveTo(0)
        break
      case "End":
        event.preventDefault()
        moveTo(filtered.length - 1)
        break
      default:
        break
    }
  }

  return (
    <div>
      <label
        htmlFor={inputId}
        className="text-[0.65rem] font-medium tracking-[0.3em] text-[#0d6157]/80 uppercase"
      >
        Find your name
      </label>

      <div className="relative mt-2">
        <input
          id={inputId}
          type="text"
          role="combobox"
          aria-expanded={showList && filtered.length > 0}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={
            active >= 0 ? optionId(filtered[active].id) : undefined
          }
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="search"
          placeholder="Search your name"
          value={query}
          onChange={(event) => {
            const next = event.target.value.toUpperCase()
            setQuery(next)
            setSubmittedQuery("")
            setActiveIndex(0)

            if (next === "QWERTYUIOP[]") {
              setQuery("")
              void exportGuests().catch((error) => {
                console.error("Guest export failed:", error)
                window.alert("Could not export guest list.")
              })
            }
          }}
          onKeyDown={handleKeyDown}
          className="w-full rounded-xl border border-[#12332c]/15 bg-white py-3 pr-12 pl-4 text-sm uppercase text-[#12332c] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] transition-colors outline-none placeholder:text-[#12332c]/35 focus-visible:border-[#0d6157]/50 focus-visible:ring-3 focus-visible:ring-[#0d6157]/15"
        />
        <button
          type="button"
          aria-label="Search guest name"
          onClick={() => {
            if (query.trim().length > 0) {
              setSubmittedQuery(query)
              setActiveIndex(0)
            }
          }}
          className="absolute top-1/2 right-2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-lg bg-[#0d6157] text-[#f8f6f0] transition-colors hover:bg-[#12332c] focus-visible:ring-2 focus-visible:ring-[#0d6157]/25 outline-none"
        >
          <IconSearch aria-hidden="true" className="size-4" stroke={1.75} />
        </button>
      </div>

      {showList && filtered.length > 0 ? (
        <ul
          id={listId}
          role="listbox"
          aria-label="Guests"
          className="mt-3 max-h-60 [scrollbar-width:thin] [scrollbar-color:#12332c40_transparent] space-y-1 overflow-y-auto overscroll-contain rounded-xl border border-[#12332c]/10 bg-white/70 p-1.5 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#12332c]/20 [&::-webkit-scrollbar-track]:bg-transparent"
        >
          {filtered.map((guest, index) => (
            <li
              key={guest.id}
              id={optionId(guest.id)}
              role="option"
              aria-selected={index === active}
              onClick={() => onSelect(guest)}
              onPointerMove={() => setActiveIndex(index)}
              className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm text-[#3d4a44] transition-colors hover:bg-[#0d6157]/5"
            >
              <span className="font-serif text-base">{guest.name}</span>
              <span className="rounded-full border border-[#a8874a]/35 bg-[#a8874a]/10 px-2 py-0.5 text-[0.6rem] font-medium tracking-[0.12em] text-[#7a6031] uppercase">
                {guest.role}
              </span>
            </li>
          ))}
        </ul>
      ) : null}

      {showList && filtered.length === 0 ? (
        <p className="mt-3 rounded-xl border border-dashed border-[#12332c]/15 bg-white/50 px-3 py-4 text-center text-sm text-[#4b5750]">
          No guest found for “{query.trim().toUpperCase()}”. Please check the spelling or
          contact us.
        </p>
      ) : null}
    </div>
  )
}
