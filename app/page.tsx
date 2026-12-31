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
    address: "Dewey Avenue, Subic Bay Freeport Zone, Olongapo City, Zambales",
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
  { label: "Time", value: "one o'clock in the afternoon" },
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
  mapSrc?: string
  directionsUrl: string
  children?: ReactNode
  layout?: "vertical" | "horizontal"
  showDirections?: boolean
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
  showDirections = true,
}: VenueCardProps) {
  const hasMap = Boolean(mapSrc)
  const isHorizontal = layout === "horizontal" && hasMap

  return (
    <article
      className={`reveal overflow-hidden rounded-2xl border border-[#12332c]/10 bg-white shadow-[0_24px_60px_-40px_rgba(18,51,44,0.55)] ${
        isHorizontal ? "grid md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]" : "flex flex-col"
      }`}
    >
      {hasMap ? (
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
      ) : null}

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
            <h3 className="mt-2 font-serif text-2xl leading-tight text-[#046307]">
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

        {showDirections ? (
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
        ) : null}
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
      <h2 className="mt-4 font-dancing text-4xl font-normal text-balance text-[#046307] sm:text-5xl">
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
          <p className="animate-in text-[0.8rem] font-medium tracking-[0.45em] text-[#046307] uppercase duration-700 fade-in slide-in-from-bottom-2 motion-reduce:animate-none sm:text-[0.85rem]">
            You're Invited to The Wedding of
          </p>

          <h1 className="mt-6 font-tangerine text-5xl font-normal tracking-tight text-balance text-[#046307] sm:text-6xl md:text-7xl">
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
              
            </p>
            <Image
              src="/assets/mr27.png"
              alt="Mack and Rolaine monogram"
              width={160}
              height={160}
              className="mx-auto mt-4 h-auto w-28 sm:w-36"
            />
            <h2
              id="story-heading"
              className="mt-4 text-sm leading-relaxed text-[#4b5750]"
            >
              With praise to God, and with the blessings of our parents,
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
              it is with great joy that we,
            </p>
            <p className="mt-6 font-montecarlo text-[1.65rem] font-normal text-[#046307] min-[390px]:text-3xl sm:text-4xl md:text-5xl">
              <span className="block whitespace-nowrap">Mack Aldrin I. Bautista</span>
              <span className="block font-tangerine">&amp;</span>
              <span className="block whitespace-nowrap">Rolaine Ann B. Ingalla</span>
            </p>
            <p className="mt-8 text-sm leading-relaxed text-[#4b5750]">
              request the honour of your presence
              in the celebration of <br></br> our love and commitment as we unite in Holy
              Matrimony.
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
            <SectionHeading eyebrow="" title="The Celebration" />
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

          <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-stretch">
            <div className="grid gap-6">
              <VenueCard
                kind="ceremony"
                eyebrow="Ceremony"
                name={wedding.ceremony.venue}
                address={wedding.ceremony.address}
                directionsUrl={ceremonyDirectionsUrl}
              />

              <VenueCard
                kind="reception"
                eyebrow="Reception"
                name={wedding.reception.venue}
                company={wedding.reception.company}
                address={wedding.reception.address}
                directionsUrl={receptionDirectionsUrl}
              />
            </div>

            <div className="relative mx-auto min-h-[28rem] w-full sm:min-h-[32rem] lg:min-h-0 lg:max-w-none">
              <Image
                src="/assets/church-yacht.png"
                alt="Church and yacht illustration"
                fill
                className="object-contain object-center"
                sizes="(min-width: 1024px) 22rem, 100vw"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="relative h-[44svh] w-full overflow-hidden border-y border-[#12332c]/10 sm:h-[62svh]">
        <Image
          src="/assets/boat-recep.jpg"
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
            <h2
              id="finer-details-heading"
              className="mt-4 font-dancing text-4xl font-normal text-[#046307] sm:text-5xl"
            >
              Dress Code
            </h2>
            <div className="reveal-line mx-auto mt-6 h-px w-16 bg-gradient-to-r from-transparent via-[#a8874a]/60 to-transparent" />
          </div>

          <div className="mt-12">
            <div className="rounded-2xl border border-[#12332c]/10 bg-[#f8f6f0] p-7 sm:p-8">
              <div>
                <div className="overflow-hidden rounded-2xl border border-[#12332c]/10 bg-[#f8f6f0]">
                  <div className="grid items-stretch gap-0 md:grid-cols-[minmax(0,17rem)_1fr]">
                    <div className="relative bg-[#efe8da]">
                      <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#a8874a]/10 to-transparent" />
                      <Image
                        src="/assets/barongtagalog-gown-removebg.png"
                        alt="Barong Tagalog and gown attire illustration"
                        width={768}
                        height={1376}
                        className="mx-auto h-full max-h-[26rem] w-full object-contain object-bottom px-6 pt-6"
                      />
                    </div>

                    <div className="flex flex-col justify-center px-6 py-7 sm:px-8">
                      <p className="text-2xl font-medium tracking-[0.28em] text-[#a8874a] uppercase">
                        Principal Sponsors
                      </p>
                      <div className="mt-5 grid gap-5 sm:grid-cols-2">
                        <div>
                          <p className="font-serif text-2xl text-[#12332c]">Ninong</p>
                          <div className="mt-2 h-px w-10 bg-[#a8874a]/40" />
                          <p className="mt-3 text-sm leading-relaxed text-[#4b5750]">
                            Cream-colored Barong Tagalog &amp;
                            <br />
                            Black Slacks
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
                    </div>
                  </div>

                  <div className="border-t border-[#12332c]/10">
                    <div className="grid items-stretch gap-0 md:grid-cols-[minmax(0,17rem)_1fr]">
                      <div className="relative bg-[#efe8da]">
                        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#a8874a]/10 to-transparent" />
                        <Image
                          src="/assets/longsleeve-gown-removebg.png"
                          alt="Long sleeve and gown attire illustration"
                          width={768}
                          height={1376}
                          className="mx-auto h-full max-h-[26rem] w-full object-contain object-bottom px-6 pt-6"
                        />
                      </div>

                      <div className="flex flex-col justify-center px-6 py-7 sm:px-8">
                        <p className="text-2xl font-medium tracking-[0.28em] text-[#a8874a] uppercase">Mga Abay</p>
                        <div className="mt-5 grid gap-5 sm:grid-cols-2">
                          <div>
                            <p className="font-serif text-2xl text-[#12332c]">Bridesmaids</p>
                            <div className="mt-2 h-px w-10 bg-[#a8874a]/40" />
                            <p className="mt-3 text-sm leading-relaxed text-[#4b5750]">
                              Emerald green floor-length gown
                            </p>
                          </div>
                          <div>
                            <p className="font-serif text-2xl text-[#12332c]">Groomsmen</p>
                            <div className="mt-2 h-px w-10 bg-[#a8874a]/40" />
                            <p className="mt-3 text-sm leading-relaxed text-[#4b5750]">
                              White Long Sleeve Polo &amp; Black Slacks
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-[#12332c]/10 px-6 py-7 sm:px-8">
                    <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
                      <div>
                        <p className="text-2xl font-medium tracking-[0.28em] text-[#a8874a] uppercase">Guests</p>
                        <p className="mt-2 text-sm leading-relaxed text-[#4b5750]">
                          Please come in your best &amp; most comfortable formal
                          attire in any of our wedding colors.
                        </p>
                        <p className="mt-3 text-[0.68rem] italic leading-relaxed tracking-[0.08em] text-[#4b5750] uppercase">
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
                            { name: "Taupe", color: "#af8647" },
                            { name: "Blush", color: "#d4a759" },
                            { name: "Sand", color: "#9e8f76" },
                            
                          ].map((swatch) => (
                            <div key={swatch.name} className="flex flex-col items-center">
                              <span
                                className="size-9 rounded-full border border-[#12332c]/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]"
                                style={{ backgroundColor: swatch.color }}
                                aria-hidden="true"
                              />
                            </div>
                          ))}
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
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="timeline"
        aria-labelledby="timeline-heading"
        className="overflow-hidden border-t border-[#12332c]/10 bg-[#f8f6f0] px-safe py-20 sm:py-28"
      >
        <div className="mx-auto w-full max-w-4xl">
          <div className="text-center">
            <div className="mt-4 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1">
              <h2
                id="timeline-heading"
                className="font-dancing text-4xl font-normal text-[#046307] sm:text-5xl"
              >
                Our Special Day
              </h2>
              <p className="font-overlock-sc text-4xl font-normal text-[#046307] sm:text-5xl">
                Timeline
              </p>
            </div>
            <div className="reveal-line mx-auto mt-6 h-px w-16 bg-gradient-to-r from-transparent via-[#a8874a]/60 to-transparent" />
          </div>

          <div className="relative mx-auto mt-14 max-w-2xl">
            <Image
              src="/assets/1x1%20church-removebg.png"
              alt=""
              width={220}
              height={260}
              className="pointer-events-none absolute hidden sm:block left-16 top-0 h-auto w-24 opacity-90 sm:left-16 sm:top-0 sm:w-36 md:left-12 md:w-44"
            />
            <Image
              src="/assets/1x1%20rings-removebg.png"
              alt=""
              width={160}
              height={160}
              className="pointer-events-none absolute hidden sm:block right-20 top-1 h-auto w-14 opacity-90 sm:right-24 sm:top-1 sm:w-20 md:right-24 md:w-24"
            />
            <Image
              src="/assets/1x1%20dance-removebg.png"
              alt=""
              width={220}
              height={260}
              className="pointer-events-none absolute hidden sm:block left-8 top-40 h-auto w-24 opacity-90 sm:left-0 sm:top-44 sm:w-36 md:-left-2 md:w-44"
            />
            <Image
              src="/assets/1x1%20yacht-removebg.png"
              alt=""
              width={220}
              height={260}
              className="pointer-events-none absolute hidden sm:block right-8 top-24 h-auto w-24 opacity-90 sm:right-0 sm:top-28 sm:w-36 md:-right-2 md:w-44"
            />
            <Image
              src="/assets/1x1%20cheers-removebg.png"
              alt=""
              width={160}
              height={160}
              className="pointer-events-none absolute hidden sm:block right-24 top-60 h-auto w-16 opacity-90 sm:right-24 sm:top-64 sm:w-24 md:right-24 md:w-28"
            />
            <Image
              src="/assets/1x1%20plates-removebg.png"
              alt=""
              width={220}
              height={260}
              className="pointer-events-none absolute hidden sm:block left-24 top-[23rem] h-auto w-24 opacity-90 sm:left-24 sm:top-[24rem] sm:w-36 md:left-20 md:w-44"
            />
            <Image
              src="/assets/1x1%20cake-removebg.png"
              alt=""
              width={220}
              height={260}
              className="pointer-events-none absolute hidden sm:block right-20 top-[23rem] h-auto w-24 opacity-90 sm:right-20 sm:top-[24rem] sm:w-36 md:right-16 md:w-44"
            />
            <ol className="space-y-7">
              {timeline.map((item) => (
                <li key={item.event} className="text-center">
                  <p className="font-serif text-sm text-[#a8874a] sm:text-base">
                    {item.time}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#12332c] sm:text-[0.95rem]">
                    {item.event}
                  </p>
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
            <h2
              id="accommodation-heading"
              className="mt-4 font-dancing text-4xl font-normal text-[#046307] sm:text-5xl"
            >
              Accommodation
            </h2>
            <div className="reveal-line mx-auto mt-6 h-px w-16 bg-gradient-to-r from-transparent via-[#a8874a]/60 to-transparent" />
          </div>

          <div className="mx-auto mt-14 max-w-5xl">
            <p className="font-serif text-3xl leading-tight text-[#12332c] sm:text-4xl">
              Stay by the bay
            </p>
            <p className="mt-5 text-sm leading-relaxed text-[#4b5750]">
              If you are looking for somewhere to spend the night, there are plenty of reasonably priced hotels around Subic Bay Freeport Zone and nearby areas.
            </p>

            <div className="mt-10">
              <VenueCard
                kind="accommodation"
                eyebrow=""
                name="Suzuki Beach Hotel"
                address="Olongapo City, Zambales"
                directionsUrl={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent("Suzuki Beach Hotel, Subic Bay Freeport Zone, Olongapo, Zambales")}`}
                showDirections={false}
              >
                <p className="text-sm leading-relaxed text-[#4b5750]">
                  For a beachfront stay, we have special tie-up rates at Suzuki Beach Hotel. You may
                  avail of the discounted rates by simply messaging their official
                  Facebook page and using the booking code below upon booking.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <p className="w-full text-[0.6rem] font-medium tracking-[0.2em] text-[#12332c]/45 uppercase">
                    Booking Code
                  </p>
                  <CopyCode value="MR27WEDDING" />
                  <p className="mt-2 w-full text-[0.6rem] font-medium tracking-[0.2em] text-[#12332c]/45 uppercase">
                    Links
                  </p>
                  <a
                    href="https://www.facebook.com/SuzukiBeachHotel"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#12332c]/15 px-4 py-2.5 text-[0.65rem] font-medium tracking-[0.16em] text-[#0d6157] uppercase transition-colors hover:border-[#0d6157]/40 hover:bg-[#0d6157]/5 focus-visible:ring-3 focus-visible:ring-[#0d6157]/25 outline-none"
                  >
                    Facebook Page
                    <IconArrowUpRight aria-hidden="true" className="size-3.5" stroke={2} />
                  </a>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent("Suzuki Beach Hotel, Subic Bay Freeport Zone, Olongapo, Zambales")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#12332c]/15 px-4 py-2.5 text-[0.65rem] font-medium tracking-[0.16em] text-[#0d6157] uppercase transition-colors hover:border-[#0d6157]/40 hover:bg-[#0d6157]/5 focus-visible:ring-3 focus-visible:ring-[#0d6157]/25 outline-none"
                  >
                    Directions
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
            <h2
              id="entourage-heading"
              className="mt-4 font-dancing text-4xl font-normal text-[#046307] sm:text-5xl"
            >
              The Entourage
            </h2>
            <div className="reveal-line mx-auto mt-6 h-px w-16 bg-gradient-to-r from-transparent via-[#a8874a]/60 to-transparent" />
          </div>

          <div className="mt-12 rounded-2xl border border-[#12332c]/10 bg-[#f8f6f0] p-7 sm:p-8">
            <h3 className="text-center text-2xl font-medium tracking-[0.28em] text-[#a8874a] uppercase">
              Principal Sponsors
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-center font-meie-script text-lg leading-relaxed text-[#4b5750]">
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
              <p className="mx-auto max-w-2xl text-center font-meie-script text-lg leading-relaxed text-[#4b5750]">
                To safeguard our sacred symbols and stand beside us as God unites our lives.
              </p>
              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <div className="space-y-6 text-center">
                  <div>
                    <h3 className="font-serif text-2xl text-[#a8874a]">
                      Best Man
                    </h3>
                    <p className="mt-4 font-serif text-lg text-[#12332c]">
                      Jules Diellen Mercado
                    </p>
                    <h3 className="mt-2 text-[0.65rem] font-medium tracking-[0.35em] text-[#0d6157]/80 uppercase">
                      Ring Bearer
                    </h3>
                  </div>
                </div>

                <div className="text-center">
                  <div>
                    <h3 className="font-serif text-2xl text-[#a8874a]">
                      Maids of Honor
                    </h3>
                    <p className="mt-4 font-serif text-lg text-[#12332c]">
                      Angelica Matic
                    </p>
                  </div>
                  <div className="mt-2">
                    <h3 className="text-[0.65rem] font-medium tracking-[0.35em] text-[#0d6157]/80 uppercase">
                      Bible Bearer
                    </h3>
                    <p className="mt-8 font-serif text-lg text-[#12332c]">
                      Angelica Viola
                    </p>
                    <h3 className="mt-2 text-[0.65rem] font-medium tracking-[0.35em] text-[#0d6157]/80 uppercase">
                      Coin Bearer
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-[#12332c]/10 bg-[#f8f6f0] p-7 sm:p-8">
            <p className="text-center text-2xl font-medium tracking-[0.28em] text-[#a8874a] uppercase">
              Secondary Sponsors
            </p>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {secondarySponsors.map((group) => (
                <div key={group.role} className="text-center">
                  <p className="font-meie-script text-base tracking-[0.02em] text-[#4b5750]">
                    {group.note}
                  </p>
                  <p className="mt-2 font-serif text-2xl text-[#a8874a]">
                    {group.role}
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
              <div className="grid gap-8 lg:grid-cols-3">
                <div className="text-center lg:col-span-2">
                  <p className="mx-auto max-w-xs font-meie-script text-base leading-relaxed text-[#4b5750]">
                    To walk with us in love and friendship
                  </p>
                  <div className="mt-5 grid gap-8 sm:grid-cols-2">
                    <div className="text-center">
                      <h3 className="font-serif text-2xl text-[#a8874a]">
                        Groomsmen
                      </h3>
                      <ul className="mt-5 space-y-2">
                        {["Syrone Bautista", "Mark Jerome Basilio"].map((name) => (
                          <li key={name} className="font-serif text-lg text-[#12332c]">
                            {name}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="text-center">
                      <h3 className="font-serif text-2xl text-[#a8874a]">
                        Bridesmaids
                      </h3>
                      <ul className="mt-5 space-y-2">
                        {["Dhenry Jhoyce Elamparo", "Je-Ann Villatuya"].map((name) => (
                          <li key={name} className="font-serif text-lg text-[#12332c]">
                            {name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <p className="mx-auto max-w-xs font-meie-script text-base leading-relaxed text-[#4b5750]">
                    To shower our path with blooms
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-[#a8874a]">
                    Flower Girls
                  </h3>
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
            <h2
              id="rsvp-heading"
              className="mt-4 font-pt-serif-caption text-4xl font-normal text-[#046307] sm:text-5xl"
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

          <p className="mt-5 text-[0.65rem] leading-relaxed tracking-[0.08em] text-[#12332c]/45">
            YOU MAY MESSAGE US ON OUR SOCIAL MEDIA ACCOUNTS OR REACH US THROUGH OUR MOBILE NUMBERS <br></br> {wedding.contact.mack} (Mack) or{" "}
            {wedding.contact.rolaine} (Rolaine).
          </p>
        </div>
      </section>
    </main>
  )
}
