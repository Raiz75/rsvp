"use client"

import { IconCheck, IconCopy } from "@tabler/icons-react"
import { useState } from "react"

export function CopyCode({ value }: { value: string }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      // no-op: clipboard may be unavailable
    }
  }

  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-[#0d6157]/20 bg-[#0d6157]/5 py-2 pr-2 pl-4">
      <span className="text-[0.68rem] font-medium tracking-[0.22em] text-[#0d6157] uppercase">
        {value}
      </span>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex size-8 items-center justify-center rounded-full border border-[#0d6157]/15 bg-white text-[#0d6157] transition-colors hover:bg-[#0d6157]/8 focus-visible:ring-2 focus-visible:ring-[#0d6157]/25 outline-none"
        aria-label={copied ? "Copied" : "Copy code"}
        title={copied ? "Copied" : "Copy code"}
      >
        {copied ? (
          <IconCheck aria-hidden="true" className="size-4" stroke={1.8} />
        ) : (
          <IconCopy aria-hidden="true" className="size-4" stroke={1.8} />
        )}
      </button>
    </div>
  )
}
