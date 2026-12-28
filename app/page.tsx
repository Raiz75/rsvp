import {
  IconArrowUpRight,
  IconBed,
  IconBuildingChurch,
  IconChevronDown,
  IconShip,
} from "@tabler/icons-react"
import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import Image from "next/image"
import { CopyCode } from "@/components/copy-code"
import { RsvpForm } from "@/components/rsvp-form"
import { getGuests } from "@/lib/guests"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "The Wedding of Mack & Rolaine",
  description:
    "Join Mack and Rolaine as they celebrate their wedding at San Roque Chapel, Subic Bay Freeport Zone, with a reception at Subic Yacht Cruise.",
}

export const viewport: Viewport = {
  themeColor: "#f8f6f0",
}

const wedding = {
  date: "Sunday, February 7, 2027",
  time: "1:00 PM",
  ceremony: {
    venue: "San Roque Chapel",
    address: "Subic Bay Freeport Zone, Olongapo City, Zambales",
  },
  reception: {
    venue: "Subic Yacht Cruise",
    company: "Subic Fishing and Yacht Charter",
    address: "Rizal Highway, Subic Bay Freeport Zone, Olongapo City, Zambales",
  },
  contact: {
    mack: "0950 581 8984",
    rolaine: "0969 590 3989",
  },
}

const details = [
  { label: "Date", value: wedding.date },
  { label: "Time", value: "1:00 PM in the afternoon" },
]

const principalSponsors = [
  ["Mr. Roderick Ingalla", "Mrs. Gladys Ingalla"],
  ["Mr. Rustico Bautista", "Ms. Esmeralda Bartolome"],
  ["Mr. Ernesto Cruz", "Mrs. Leony Layug"],
  ["Mr. Alfredo Vitangcol Jr.", "Ms. Jasmin Bautista"],
  ["Mr. Eduardo Delos Santos", "Mrs. Leilanie Cristobal"],
]

const secondarySponsors = [
  {
    role: "Candle",
    note: "To light our path",
    names: ["Raizen Ingalla", "Mikee Andrea Bautista"],
  },
  {
    role: "Veil",
    note: "To clothe us as one",
    names: ["Kym Valmocena", "Marie Michaela Lising"],
  },
  {
    role: "Cord",
    note: "To bind us together in love",
    names: ["Joshua Hernandez", "Ma.Jeralyn Hernandez"],
  },
]

const timeline = [
  { time: "1:00 PM", event: "Arrival @ San Roque Chapel" },
  { time: "1:30 PM", event: "Wedding Ceremony" },
  { time: "3:30 PM", event: "Arrival & Registration @ Subic Yacht" },
  { time: "4:00 PM", event: "Cocktails & Social Hour" },
  { time: "4:30 PM", event: "Set Sail to Celebrate" },
  { time: "5:00 PM", event: "Reception Program" },
  { time: "6:00 PM", event: "Dinner & Celebration" },
]

type VenueCardProps = {
  kind: "ceremony" | "reception" | "accommodation"
  eyebrow: string
  name: string
  company?: string
  address: string
  mapSrc: string
  directionsUrl: string
  children?: ReactNode
  layout?: "vertical" | "horizontal"
}

function VenueCard({
  kind,
  eyebrow,
  name,
  company,
  address,
  mapSrc,
  directionsUrl,
  children,
  layout = "vertical",
}: VenueCardProps) {
  const isHorizontal = layout === "horizontal"

  return (
    <article
      className={`reveal overflow-hidden rounded-2xl border border-[#12332c]/10 bg-white shadow-[0_24px_60px_-40px_rgba(18,51,44,0.55)] ${
        isHorizontal ? "grid md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]" : "flex flex-col"
      }`}
    >
      <div
        className={`relative w-full bg-[#f3f0e6] ${
          isHorizontal
            ? "min-h-[18rem] border-b border-[#12332c]/10 md:min-h-full md:border-r md:border-b-0"
            : "aspect-[16/10] border-b border-[#12332c]/10"
        }`}
      >
        <iframe
          title={`Map to ${name}`}
          src={mapSrc}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-[#a8874a]/30 bg-[#a8874a]/10 text-[#a8874a]">
            {kind === "ceremony" ? (
              <IconBuildingChurch
                aria-hidden="true"
                className="size-5"
                stroke={1.5}
              />
            ) : kind === "reception" ? (
              <IconShip aria-hidden="true" className="size-5" stroke={1.5} />
            ) : (
              <IconBed aria-hidden="true" className="size-5" stroke={1.5} />
            )}
          </span>

          <div className="min-w-0">
            <p className="text-[0.65rem] font-medium tracking-[0.3em] text-[#0d6157]/75 uppercase">
              {eyebrow}
            </p>
            <h3 className="mt-2 font-serif text-2xl leading-tight text-[#12332c]">
              {name}
            </h3>
            {company ? (
              <p className="mt-1.5 text-[0.65rem] font-medium tracking-[0.16em] text-[#12332c]/55 uppercase">
                {company}
              </p>
            ) : null}
            <p className="mt-2 text-sm leading-relaxed text-[#4b5750]">
              {address}
            </p>
          </div>
        </div>

        {children ? <div className="mt-6">{children}</div> : null}

        <div className="mt-auto pt-6">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#12332c]/15 px-5 py-2.5 text-[0.65rem] font-medium tracking-[0.2em] text-[#0d6157] uppercase transition-colors outline-none hover:border-[#0d6157]/40 hover:bg-[#0d6157]/5 focus-visible:ring-3 focus-visible:ring-[#0d6157]/25"
          >
            Directions
            <IconArrowUpRight
              aria-hidden="true"
              className="size-3.5"
              stroke={2}
            />
          </a>
        </div>
      </div>
    </article>
  )
}

function SectionHeading({
  eyebrow,
  title,
  align = "center",
}: {
  eyebrow: string
  title: string
  align?: "center" | "left"
}) {
  return (
    <div
      className={
        align === "center" ? "text-center" : "text-center md:text-left"
      }
    >
      <p className="text-[0.7rem] font-medium tracking-[0.4em] text-[#0d6157]/80 uppercase">
        {eyebrow}
      </p>
      <h2 className="mt-4 font-serif text-4xl font-normal text-balance text-[#12332c] sm:text-5xl">
        {title}
      </h2>
      <div
        className={`reveal-line mt-6 h-px w-16 bg-gradient-to-r from-transparent via-[#a8874a]/60 to-transparent ${align === "center" ? "mx-auto" : "mx-auto md:mx-0 md:origin-left"}`}
      />
    </div>
  )
}

export default async function Page() {
  const guests = await getGuests().catch((error: unknown) => {
    console.error("Failed to load guests:", error)
    return []
  })

  const ceremonyMapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    `${wedding.ceremony.venue}, ${wedding.ceremony.address}`
  )}&output=embed`

  const receptionMapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    `${wedding.reception.venue}, ${wedding.reception.address}`
  )}&output=embed`

  const ceremonyDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${wedding.ceremony.venue}, ${wedding.ceremony.address}`
  )}`

  const receptionDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${wedding.reception.venue}, ${wedding.reception.address}`
  )}`

  return (
    <main className="overflow-x-clip bg-[#f8f6f0]">
      <section className="relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden px-safe py-20 text-center">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/assets/coverpage.jpg"
            alt=""
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="flex w-full max-w-2xl flex-col items-center md:translate-x-[8%]">
          <p className="animate-in text-[0.7rem] font-medium tracking-[0.45em] text-[#0d6157]/80 uppercase duration-700 fade-in slide-in-from-bottom-2 motion-reduce:animate-none">
            The Wedding of
          </p>

          <h1 className="mt-6 font-serif text-5xl font-normal tracking-tight text-balance text-[#12332c] sm:text-6xl md:text-7xl">
            <span className="hero-word" style={{ animationDelay: "150ms" }}>
              Mack
            </span>{" "}
            <span className="hero-word" style={{ animationDelay: "300ms" }}>
              &amp;
            </span>{" "}
            <span className="hero-word" style={{ animationDelay: "450ms" }}>
              Rolaine
            </span>
          </h1>
        </div>

        <div className="absolute inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] flex justify-center md:translate-x-[8%]">
          <a
            href="#story"
            aria-label="Scroll to our story"
            className="rounded-full p-3 text-[#0d6157]/70 transition-colors hover:text-[#12332c] focus-visible:ring-2 focus-visible:ring-[#0d6157]/40 focus-visible:ring-offset-4 focus-visible:ring-offset-[#f8f6f0]"
          >
            <IconChevronDown
              aria-hidden="true"
              className="size-7 animate-scroll-hint motion-reduce:animate-none"
              stroke={1.5}
            />
          </a>
        </div>
      </section>

      <section
        id="story"
        aria-labelledby="story-heading"
        className="scroll-mt-4 border-t border-[#12332c]/10 bg-[#f8f6f0] px-safe py-20 sm:py-28"
      >
        <div className="mx-auto grid w-full max-w-5xl items-center gap-12 md:grid-cols-2 md:gap-16">
          <div className="reveal-mask overflow-hidden rounded-3xl border border-[#12332c]/10 shadow-[0_30px_80px_-50px_rgba(18,51,44,0.6)]">
            <div className="relative aspect-[4/5] w-full">
              <Image
                src="/assets/rings.jpg"
                alt="Mack and Rolaine"
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="slide-right text-center">
            <p className="text-[0.7rem] font-medium tracking-[0.4em] text-[#0d6157]/80 uppercase">
              Our Invitation
            </p>
            <h2
              id="story-heading"
              className="mt-4 font-serif text-4xl font-normal text-balance text-[#12332c] sm:text-5xl"
            >
              With praise to God and with the blessings of our parents,
            </h2>
            <div className="reveal-line mx-auto mt-6 h-px w-16 bg-gradient-to-r from-transparent via-[#a8874a]/60 to-transparent" />

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="font-serif text-base leading-relaxed text-[#12332c]">
                  Mr. Leon D. Bautista
                </p>
                <p className="font-serif text-base leading-relaxed text-[#12332c]">
                  Mrs. Priscila I. Bautista
                </p>
              </div>
              <div>
                <p className="font-serif text-base leading-relaxed text-[#12332c]">
                  Mr. Ronald V. Ingalla
                </p>
                <p className="font-serif text-base leading-relaxed text-[#12332c]">
                  Mrs. Leilani B. Ingalla
                </p>
              </div>
            </div>

            <p className="mt-8 text-sm leading-relaxed text-[#4b5750]">
              it is with great joy that we request the honour of your presence
              in the celebration of our love and commitment as we unite in Holy
              Matrimony.
            </p>
            <p className="mt-6 font-serif text-lg text-[#0d6157] italic">
              Mack Aldrin I. Bautista &amp; Rolaine Ann B. Ingalla
            </p>
          </div>
        </div>
      </section>

      <section
        id="details"
        aria-labelledby="details-heading"
        className="scroll-mt-4 border-t border-[#12332c]/10 bg-[#f8f6f0] px-safe py-20 sm:py-28"
      >
        <div className="mx-auto w-full max-w-4xl">
          <div className="slide-left text-center">
            <SectionHeading eyebrow="When & Where" title="The Celebration" />
          </div>

          <dl className="reveal-stagger mt-12 grid gap-10 text-center sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-[#12332c]/10">
            {details.map((item) => (
              <div key={item.label} className="sm:px-6">
                <dt className="text-[0.65rem] font-medium tracking-[0.3em] text-[#0d6157]/75 uppercase">
                  {item.label}
                </dt>
                <dd className="mt-3 font-serif text-lg leading-snug text-[#12332c]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <VenueCard
              kind="ceremony"
              eyebrow="Ceremony"
              name={wedding.ceremony.venue}
              address={wedding.ceremony.address}
              mapSrc={ceremonyMapSrc}
              directionsUrl={ceremonyDirectionsUrl}
            />

            <VenueCard
              kind="reception"
              eyebrow="Reception to Follow"
              name={wedding.reception.venue}
              company={wedding.reception.company}
              address={wedding.reception.address}
              mapSrc={receptionMapSrc}
              directionsUrl={receptionDirectionsUrl}
            />
          </div>
        </div>
      </section>

      <div className="relative h-[44svh] w-full overflow-hidden border-y border-[#12332c]/10 sm:h-[62svh]">
        <Image
          src="/assets/img2.jpg"
          alt=""
          fill
          sizes="100vw"
          className="parallax object-cover"
        />
      </div>

      <section
        id="finer-details"
        aria-labelledby="finer-details-heading"
        className="border-t border-[#12332c]/10 bg-[#f3f0e6] px-safe py-20 sm:py-28"
      >
        <div className="mx-auto w-full max-w-5xl">
          <div className="text-center">
            <p className="text-[0.7rem] font-medium tracking-[0.4em] text-[#0d6157]/80 uppercase">
              The Finer Details
            </p>
            <h2
              id="finer-details-heading"
              className="mt-4 font-serif text-4xl font-normal text-[#12332c] sm:text-5xl"
            >
              Dress Code
            </h2>
            <div className="reveal-line mx-auto mt-6 h-px w-16 bg-gradient-to-r from-transparent via-[#a8874a]/60 to-transparent" />
          </div>

          <div className="mt-12">
            <div className="rounded-2xl border border-[#12332c]/10 bg-[#f8f6f0] p-7 sm:p-8">
              <div>
                <p className="text-[0.65rem] font-medium tracking-[0.3em] text-[#0d6157]/75 uppercase">
                  Dress Code
                </p>

                <div className="mt-6 overflow-hidden rounded-2xl border border-[#12332c]/10 bg-[#f8f6f0]">
                  <div className="grid items-stretch gap-0 md:grid-cols-[minmax(0,17rem)_1fr]">
                    <div className="relative bg-[#efe8da]">
                      <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#a8874a]/10 to-transparent" />
                      <Image
                        src="/assets/ninong-ninang.png"
                        alt="Ninong and Ninang attire illustration"
                        width={768}
                        height={1376}
                        className="mx-auto h-full max-h-[26rem] w-full object-contain object-bottom px-6 pt-6"
                      />
                    </div>

                    <div className="flex flex-col justify-center px-6 py-7 sm:px-8">
                      <p className="text-[0.6rem] font-medium tracking-[0.28em] text-[#a8874a] uppercase">
                        Principal Sponsors
                      </p>
                      <div className="mt-5 grid gap-5 sm:grid-cols-2">
                        <div>
                          <p className="font-serif text-2xl text-[#12332c]">Ninong</p>
                          <div className="mt-2 h-px w-10 bg-[#a8874a]/40" />
                          <p className="mt-3 text-sm leading-relaxed text-[#4b5750]">
                            Cream-colored Barong Tagalog &amp; Black Slacks
                          </p>
                        </div>
                        <div>
                          <p className="font-serif text-2xl text-[#12332c]">Ninang</p>
                          <div className="mt-2 h-px w-10 bg-[#a8874a]/40" />
                          <p className="mt-3 text-sm leading-relaxed text-[#4b5750]">
                            Champagne-colored floor-length gown
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 border-t border-[#12332c]/10 pt-5">
                        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
                          <div>
                            <p className="font-serif text-lg text-[#12332c]">Guests</p>
                            <p className="mt-2 text-sm leading-relaxed text-[#4b5750]">
                              Please come in your best &amp; most comfortable formal
                              attire in any of our wedding colors.
                            </p>
                            <p className="mt-3 text-[0.68rem] leading-relaxed tracking-[0.08em] text-[#12332c]/60 uppercase">
                              Note: Kindly refrain from wearing white or ivory.
                            </p>
                          </div>

                          <div className="md:justify-self-end">
                            <p className="text-[0.6rem] font-medium tracking-[0.24em] text-[#12332c]/45 uppercase">
                              Wedding Colors
                            </p>
                            <div className="mt-3 flex flex-nowrap gap-4 md:justify-end">
                              {[
                                { name: "Rust", color: "#9E6014" },
                                { name: "Blush", color: "#F4D4B7" },
                                { name: "Sand", color: "#CFB890" },
                                { name: "Taupe", color: "#AB9A93" },
                              ].map((swatch) => (
                                <div key={swatch.name} className="flex flex-col items-center gap-2">
                                  <span
                                    className="size-9 rounded-full border border-[#12332c]/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]"
                                    style={{ backgroundColor: swatch.color }}
                                    aria-hidden="true"
                                  />
                                  <span className="text-[0.52rem] tracking-[0.12em] text-[#4b5750] uppercase">
                                    {swatch.name}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-[#12332c]/10 pt-6">
                <p className="text-[0.65rem] font-medium tracking-[0.3em] text-[#0d6157]/75 uppercase">
                  A Note on Gifts
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#4b5750]">
                  Having you with us to celebrate our love and commitment is the
                  only gift we ask for. Your presence, prayers, and warm wishes
                  are truly the greatest blessing we could receive.
                </p>

                <p className="mt-8 text-[0.65rem] font-medium tracking-[0.3em] text-[#0d6157]/75 uppercase">
                  Contact
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#4b5750]">
                  You may message us on our social media accounts or reach us
                  through our mobile numbers:
                </p>
                <p className="mt-3 font-serif text-base text-[#12332c]">
                  Mack &mdash; {wedding.contact.mack}
                </p>
                <p className="mt-1 font-serif text-base text-[#12332c]">
                  Rolaine &mdash; {wedding.contact.rolaine}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="timeline"
        aria-labelledby="timeline-heading"
        className="border-t border-[#12332c]/10 bg-[#f8f6f0] px-safe py-20 sm:py-28"
      >
        <div className="mx-auto w-full max-w-4xl">
          <div className="text-center">
            <p className="text-[0.7rem] font-medium tracking-[0.4em] text-[#0d6157]/80 uppercase">
              The Other Details
            </p>
            <h2
              id="timeline-heading"
              className="mt-4 font-serif text-4xl font-normal text-[#12332c] sm:text-5xl"
            >
              Our Special Day
            </h2>
            <div className="reveal-line mx-auto mt-6 h-px w-16 bg-gradient-to-r from-transparent via-[#a8874a]/60 to-transparent" />
          </div>

          <div className="mx-auto mt-14 max-w-2xl">
            <p className="text-center text-[0.65rem] font-medium tracking-[0.3em] text-[#0d6157]/75 uppercase">
              Timeline
            </p>
            <ol className="relative mt-10">
              <div
                className="absolute top-2 bottom-2 left-[4.5rem] w-px bg-gradient-to-b from-[#a8874a]/50 via-[#a8874a]/20 to-transparent"
                aria-hidden="true"
              />
              {timeline.map((item, index) => (
                <li
                  key={item.event}
                  className="relative grid grid-cols-[4.25rem_1fr] gap-7 pb-7 last:pb-0"
                >
                  <div className="pt-0.5 text-right">
                    <span className="font-serif text-sm text-[#a8874a]">
                      {item.time}
                    </span>
                  </div>
                  <div className="relative pl-2">
                    <span
                      className="absolute top-1.5 -left-[1.45rem] flex size-3 items-center justify-center rounded-full border border-[#a8874a]/60 bg-[#f8f6f0]"
                      aria-hidden="true"
                    >
                      <span className="size-1 rounded-full bg-[#a8874a]" />
                    </span>
                    <p className="text-[0.6rem] font-medium tracking-[0.2em] text-[#12332c]/35 uppercase">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#12332c] sm:text-[0.95rem]">
                      {item.event}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section
        id="accommodation"
        aria-labelledby="accommodation-heading"
        className="border-t border-[#12332c]/10 bg-[#f3f0e6] px-safe py-20 sm:py-28"
      >
        <div className="mx-auto w-full max-w-5xl">
          <div className="text-center">
            <p className="text-[0.7rem] font-medium tracking-[0.4em] text-[#0d6157]/80 uppercase">
              Where to Stay
            </p>
            <h2
              id="accommodation-heading"
              className="mt-4 font-serif text-4xl font-normal text-[#12332c] sm:text-5xl"
            >
              Accommodation
            </h2>
            <div className="reveal-line mx-auto mt-6 h-px w-16 bg-gradient-to-r from-transparent via-[#a8874a]/60 to-transparent" />
          </div>

          <div className="mx-auto mt-14 max-w-5xl">
            <p className="font-serif text-3xl leading-tight text-[#12332c] sm:text-4xl">
              Stay a little longer by the bay.
            </p>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#4b5750]">
              If you are looking for somewhere to spend the night, there are
              plenty of reasonably priced hotels around Subic Bay Freeport Zone
              and nearby areas.
            </p>

            <div className="mt-10">
              <VenueCard
                kind="accommodation"
                eyebrow="Beachfront Stay"
                name="Suzuki Beach Hotel"
                address="Subic Bay Freeport Zone, Olongapo, Zambales"
                mapSrc={`https://maps.google.com/maps?q=${encodeURIComponent("Suzuki Beach Hotel, Subic Bay Freeport Zone, Olongapo, Zambales")}&output=embed`}
                directionsUrl={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent("Suzuki Beach Hotel, Subic Bay Freeport Zone, Olongapo, Zambales")}`}
                layout="horizontal"
              >
                <p className="text-sm leading-relaxed text-[#4b5750]">
                  For a beachfront stay, we have special tie-up rates. You may
                  avail of the discounted rates by simply messaging their official
                  Facebook page and using the code below upon booking.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <p className="w-full text-[0.6rem] font-medium tracking-[0.2em] text-[#12332c]/45 uppercase">
                    Booking Code
                  </p>
                  <CopyCode value="MR27WEDDING" />
                  <a
                    href="https://www.facebook.com/SuzukiBeachHotel"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#12332c]/15 px-4 py-2.5 text-[0.65rem] font-medium tracking-[0.16em] text-[#0d6157] uppercase transition-colors hover:border-[#0d6157]/40 hover:bg-[#0d6157]/5 focus-visible:ring-3 focus-visible:ring-[#0d6157]/25 outline-none"
                  >
                    Facebook Page
                    <IconArrowUpRight aria-hidden="true" className="size-3.5" stroke={2} />
                  </a>
                </div>
              </VenueCard>
            </div>
          </div>
        </div>
      </section>

      <section
        id="entourage"
        aria-labelledby="entourage-heading"
        className="border-t border-[#12332c]/10 bg-[#f3f0e6] px-safe py-20 sm:py-28"
      >
        <div className="mx-auto w-full max-w-5xl">
          <div className="text-center">
            <p className="text-[0.7rem] font-medium tracking-[0.4em] text-[#0d6157]/80 uppercase">
              Our Beloved
            </p>
            <h2
              id="entourage-heading"
              className="mt-4 font-serif text-4xl font-normal text-[#12332c] sm:text-5xl"
            >
              The Entourage
            </h2>
            <div className="reveal-line mx-auto mt-6 h-px w-16 bg-gradient-to-r from-transparent via-[#a8874a]/60 to-transparent" />
          </div>

          <div className="mt-12 rounded-2xl border border-[#12332c]/10 bg-[#f8f6f0] p-7 sm:p-8">
            <h3 className="text-center text-[0.65rem] font-medium tracking-[0.35em] text-[#0d6157]/80 uppercase">
              Principal Sponsors
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-[#4b5750]">
              To bless our union and stand as witnesses to our commitment.
            </p>
            <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {principalSponsors.flat().map((name) => (
                <li
                  key={name}
                  className="text-center font-serif text-base leading-relaxed text-[#12332c] sm:text-lg"
                >
                  {name}
                </li>
              ))}
            </ul>

            <div className="mt-10 border-t border-[#12332c]/10 pt-8">
              <p className="mx-auto max-w-2xl text-center text-sm leading-relaxed text-[#4b5750]">
                To safeguard our sacred symbols and stand beside us as God unites our lives.
              </p>
              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <div className="space-y-6 text-center">
                  <div>
                    <h3 className="text-[0.65rem] font-medium tracking-[0.35em] text-[#0d6157]/80 uppercase">
                      Best Man
                    </h3>
                    <p className="mt-4 font-serif text-lg text-[#12332c]">
                      Jules Diellen Mercado
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[0.65rem] font-medium tracking-[0.35em] text-[#0d6157]/80 uppercase">
                      Ring Bearer
                    </h3>
                  </div>
                </div>

                <div className="space-y-6 text-center">
                  <div>
                    <h3 className="text-[0.65rem] font-medium tracking-[0.35em] text-[#0d6157]/80 uppercase">
                      Maids of Honor
                    </h3>
                    <p className="mt-4 font-serif text-lg text-[#12332c]">
                      Angelica Matic
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[0.65rem] font-medium tracking-[0.35em] text-[#0d6157]/80 uppercase">
                      Bible Bearer
                    </h3>
                    <p className="mt-4 font-serif text-lg text-[#12332c]">
                      Angelica Viola
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[0.65rem] font-medium tracking-[0.35em] text-[#0d6157]/80 uppercase">
                      Coin Bearer
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-[#12332c]/10 bg-[#f8f6f0] p-7 sm:p-8">
            <p className="text-center text-[0.65rem] font-medium tracking-[0.35em] text-[#0d6157]/80 uppercase">
              Secondary Sponsors
            </p>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {secondarySponsors.map((group) => (
                <div key={group.role} className="text-center">
                  <p className="font-serif text-2xl text-[#12332c]">
                    {group.role}
                  </p>
                  <p className="mt-2 text-xs tracking-[0.06em] text-[#4b5750]">
                    {group.note}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {group.names.map((name) => (
                      <li
                        key={name}
                        className="font-serif text-base text-[#12332c]"
                      >
                        {name}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-10 border-t border-[#12332c]/10 pt-8">
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                <div className="text-center">
                  <h3 className="text-[0.65rem] font-medium tracking-[0.35em] text-[#0d6157]/80 uppercase">
                    Groomsmen
                  </h3>
                  <p className="mx-auto mt-3 max-w-xs text-xs leading-relaxed text-[#4b5750]">
                    To walk with us in love and friendship
                  </p>
                  <ul className="mt-5 space-y-2">
                    {["Mark Jerome Basilio", "Syrone Bautista"].map((name) => (
                      <li key={name} className="font-serif text-lg text-[#12332c]">
                        {name}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="text-center">
                  <h3 className="text-[0.65rem] font-medium tracking-[0.35em] text-[#0d6157]/80 uppercase">
                    Bridesmaids
                  </h3>
                  <p className="mx-auto mt-3 max-w-xs text-xs leading-relaxed text-[#4b5750]">
                    To walk with us in love and friendship
                  </p>
                  <ul className="mt-5 space-y-2">
                    {["Je-Ann Villatuya", "Dhenry Jhoyce Elamparo"].map((name) => (
                      <li key={name} className="font-serif text-lg text-[#12332c]">
                        {name}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="text-center">
                  <h3 className="text-[0.65rem] font-medium tracking-[0.35em] text-[#0d6157]/80 uppercase">
                    Flower Girls
                  </h3>
                  <p className="mx-auto mt-3 max-w-xs text-xs leading-relaxed text-[#4b5750]">
                    To shower our path with blooms
                  </p>
                  <ul className="mt-5 space-y-2">
                    {["Misha Leinne Dela Cruz", "Maecy Loucille Dela Cruz"].map(
                      (name) => (
                        <li key={name} className="font-serif text-lg text-[#12332c]">
                          {name}
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="rsvp"
        aria-labelledby="rsvp-heading"
        className="scroll-mt-4 border-t border-[#12332c]/10 bg-[#f8f6f0] px-safe py-20 sm:py-28"
      >
        <div className="mx-auto w-full max-w-2xl text-center">
          <div className="slide-left">
            <p className="text-[0.7rem] font-medium tracking-[0.4em] text-[#0d6157]/80 uppercase">
              Kindly Respond
            </p>
            <h2
              id="rsvp-heading"
              className="mt-4 font-serif text-4xl font-normal text-[#12332c] sm:text-5xl"
            >
              RSVP
            </h2>
            <div className="reveal-line mx-auto mt-6 h-px w-16 bg-gradient-to-r from-transparent via-[#a8874a]/60 to-transparent" />
            <p className="mt-6 text-sm leading-relaxed text-[#4b5750]">
              Please confirm your attendance on or before{" "}
              <span className="font-medium text-[#12332c]">
                January 7, 2027
              </span>
              .
            </p>
          </div>

          <RsvpForm guests={guests} />

          <p className="mt-6 text-sm leading-relaxed text-[#4b5750]">
            Because we are keeping our celebration intimate, seats are
            strictly limited.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[#4b5750]">
            Having you with us to celebrate our love and commitment is the
            only gift we ask for. Your presence, prayers, and warm wishes
            are truly the greatest blessing we could receive.
          </p>

          <p className="mt-5 text-[0.65rem] leading-relaxed tracking-[0.08em] text-[#12332c]/45">
            You may also reach us at {wedding.contact.mack} (Mack) or{" "}
            {wedding.contact.rolaine} (Rolaine).
          </p>
        </div>
      </section>
    </main>
  )
}
