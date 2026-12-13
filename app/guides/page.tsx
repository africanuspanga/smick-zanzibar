import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { guides } from "@/lib/data/guides"
import { plainText } from "@/lib/guide-text"

export const metadata: Metadata = {
  title: "Zanzibar Travel Guides",
  description:
    "Local Zanzibar travel guides from Stone Town: holidays, safari and beach trips, weather by month, beaches, snorkelling, visas and insurance, costs, safety and itineraries.",
  alternates: { canonical: "/guides" },
}

export default function GuidesPage() {
  return (
    <>
      <PageHero
        image="/img/guides/zanzibar-weather.webp"
        eyebrow="Travel guides"
        title="Zanzibar travel guides from a local"
        crumbs={[{ href: "/", label: "Home" }, { label: "Guides" }]}
      >
        <p>Everything I tell travellers before they arrive — seasons, beaches, entry rules, costs and day-by-day plans.</p>
      </PageHero>

      <section className="container-x mt-16">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/guides/${g.slug}`}
                className="group card-lift flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white p-2.5 ring-1 ring-line"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.35rem]">
                  <Image
                    src={g.image}
                    alt={g.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="chip absolute top-3 left-3">{g.eyebrow}</span>
                </div>
                <div className="flex flex-1 flex-col px-2.5 pt-4 pb-2">
                  <h2 className="text-lg leading-snug font-bold">{g.h1}</h2>
                  <p className="mt-2 line-clamp-3 text-sm text-muted-ink">{plainText(g.metaDescription)}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-sun-ink">
                    Read the guide <ArrowUpRight className="size-4" aria-hidden />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
