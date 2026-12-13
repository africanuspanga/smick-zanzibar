import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, Check, MessageCircle, Plus } from "lucide-react"
import { ExperienceCard } from "@/components/experience-card"
import { JsonLd } from "@/components/json-ld"
import { PageHero } from "@/components/page-hero"
import { SectionHeading } from "@/components/section-heading"
import { allExperiences } from "@/lib/data"
import { getGuide, guides, guidesUpdated } from "@/lib/data/guides"
import { GuideText, plainText } from "@/lib/guide-text"
import { site, whatsappUrl } from "@/lib/site"

export const dynamicParams = false

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }))
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const guide = getGuide(slug)
  if (!guide) return {}
  const description = plainText(guide.metaDescription)
  return {
    title: { absolute: guide.metaTitle },
    description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: { type: "article", title: guide.metaTitle, description, images: [guide.image] },
    twitter: { card: "summary_large_image", title: guide.metaTitle, description, images: [guide.image] },
  }
}

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const { slug } = await params
  const guide = getGuide(slug)
  if (!guide) notFound()

  const url = `${site.url}/guides/${guide.slug}`
  const related = guide.related.map((s) => allExperiences.find((e) => e.slug === s)).filter((e) => e !== undefined)
  const more = guides.filter((g) => g.slug !== guide.slug)

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              headline: guide.h1,
              description: plainText(guide.metaDescription),
              image: `${site.url}${guide.image}`,
              dateModified: guidesUpdated,
              mainEntityOfPage: url,
              author: { "@type": "Organization", name: site.name, url: site.url },
              publisher: { "@type": "Organization", name: site.name, url: site.url },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site.url },
                { "@type": "ListItem", position: 2, name: "Guides", item: `${site.url}/guides` },
                { "@type": "ListItem", position: 3, name: guide.linkLabel, item: url },
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: guide.faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: plainText(f.a) },
              })),
            },
          ],
        }}
      />

      <PageHero
        image={guide.image}
        eyebrow={guide.eyebrow}
        title={guide.h1}
        crumbs={[{ href: "/", label: "Home" }, { href: "/guides", label: "Guides" }, { label: guide.linkLabel }]}
      >
        <p>
          <GuideText text={guide.intro} />
        </p>
      </PageHero>
      <p className="container-x mt-3 text-right text-xs text-muted-ink">
        Photo: <a href={guide.credit.url} rel="noopener" target="_blank" className="underline underline-offset-2">{guide.credit.name}</a> on Unsplash
      </p>

      <div className="container-x mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
        <article className="max-w-3xl">
          {guide.sections.map((s) => (
            <section key={s.heading} className="mt-12 first:mt-0">
              <h2 className="text-2xl leading-tight font-bold sm:text-3xl">{s.heading}</h2>
              {s.bullets && (
                <ul className="mt-5 space-y-3">
                  {s.bullets.map((b, i) => (
                    <li key={i} className="flex gap-3 text-lg leading-relaxed text-ink/80">
                      <span className="mt-1.5 grid size-5 shrink-0 place-items-center rounded-full bg-sun-soft text-navy">
                        <Check className="size-3.5" aria-hidden />
                      </span>
                      <span>
                        <GuideText text={b} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {s.table && (
                <div className="mt-5 overflow-x-auto rounded-2xl ring-1 ring-line">
                  <table className="w-full min-w-[480px] text-left text-sm sm:text-base">
                    <thead className="bg-sand font-display text-navy">
                      <tr>
                        {s.table.head.map((h) => (
                          <th key={h} scope="col" className="px-4 py-3 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map((r, ri) => (
                        <tr key={ri} className="border-t border-line">
                          {r.map((c, i) => (
                            <td key={i} className={i === 0 ? "px-4 py-3 font-semibold text-navy" : "px-4 py-3 text-ink/80"}>
                              <GuideText text={c} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {s.body?.map((p, i) => (
                <p key={i} className="mt-5 text-lg leading-relaxed text-ink/80">
                  <GuideText text={p} />
                </p>
              ))}
            </section>
          ))}
          <p className="mt-12 text-sm text-muted-ink">
            Last updated{" "}
            <time dateTime={guidesUpdated}>
              {new Date(guidesUpdated).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
            </time>
            . Prices are in US dollars and taken from my current price lists.
          </p>
        </article>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[1.75rem] bg-navy-deep p-6 text-white">
            <p className="font-script text-2xl text-sun">Karibu!</p>
            <h2 className="mt-1 text-2xl font-bold">Plan it with a local</h2>
            <p className="mt-3 text-white/80">
              Send me your dates and hotel on WhatsApp and I&apos;ll put together your pickups, tours and safari — no payment needed to ask.
            </p>
            <a
              href={whatsappUrl(`Hi ${site.shortName}! I read your guide "${guide.linkLabel}" and would like help planning my Zanzibar trip.`)}
              target="_blank"
              rel="noopener"
              className="btn-sun mt-5 w-full justify-center"
            >
              <MessageCircle className="size-4" aria-hidden /> Chat on WhatsApp
            </a>
          </div>
          <nav aria-label="More Zanzibar guides" className="mt-6 rounded-[1.75rem] bg-sand p-6">
            <h2 className="text-lg font-bold">More Zanzibar guides</h2>
            <ul className="mt-3 space-y-2">
              {more.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`} className="text-ink/80 hover:text-ocean-ink">
                    {g.linkLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-24 bg-sand py-20">
          <div className="container-x">
            <SectionHeading eyebrow="Book with SMICK" title="Tours for this trip" />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((e) => (
                <ExperienceCard key={e.slug} item={e} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="container-x mt-24 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading eyebrow="Good to know" title="Frequently asked questions" />
        <div className="space-y-3">
          {guide.faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl bg-white ring-1 ring-line open:shadow-[0_16px_40px_-24px_rgba(11,42,82,0.4)]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-display text-lg font-semibold text-navy [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sun-soft text-navy transition-transform group-open:rotate-45">
                  <Plus className="size-4" aria-hidden />
                </span>
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-ink/75">
                <GuideText text={f.a} />
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="container-x mt-20 mb-4 text-center">
        <Link href="/guides" className="btn-outline">
          All Zanzibar guides <ArrowRight className="size-4" aria-hidden />
        </Link>
      </section>
    </>
  )
}
