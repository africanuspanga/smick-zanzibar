import Link from "next/link"
import { Fragment, type ReactNode } from "react"
import { allExperiences, formatPrice } from "@/lib/data"
import { findTransferPrice } from "@/lib/data/transfers"

/** Replaces {{p:slug}} (experience "from" price) and {{t:place}} (airport pickup price) tokens. */
export function fillPrices(text: string): string {
  return text.replace(/\{\{(p|t):([^}]+)\}\}/g, (_, kind: string, key: string) => {
    if (kind === "p") {
      const e = allExperiences.find((x) => x.slug === key)
      if (!e) throw new Error(`Guide price token: unknown experience "${key}"`)
      return formatPrice(e)
    }
    const price = findTransferPrice("Airport", key)
    if (price === undefined) throw new Error(`Guide price token: no transfer price to "${key}"`)
    return `$${price}`
  })
}

/** Renders guide text: price tokens plus [label](/path) internal links. */
export function GuideText({ text }: { text: string }) {
  const parts: ReactNode[] = []
  const re = /\[([^\]]+)\]\((\/[^)\s]*)\)/g
  const filled = fillPrices(text)
  let last = 0
  for (const m of filled.matchAll(re)) {
    parts.push(filled.slice(last, m.index))
    parts.push(
      <Link key={m.index} href={m[2]} className="font-semibold text-ocean-ink underline decoration-ocean/40 underline-offset-4 hover:decoration-ocean">
        {m[1]}
      </Link>,
    )
    last = m.index + m[0].length
  }
  parts.push(filled.slice(last))
  return <>{parts.map((p, i) => <Fragment key={i}>{p}</Fragment>)}</>
}

/** Plain text (links reduced to their label) for meta tags and JSON-LD. */
export function plainText(text: string) {
  return fillPrices(text).replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, "$1")
}
