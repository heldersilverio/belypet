import { Metadata } from "next"

import FeaturedProducts from "@modules/home/components/featured-products"
import Hero from "@modules/home/components/hero"
import { listCollections } from "@lib/data/collections"
import { getRegion, listRegions } from "@lib/data/regions"
import { toJsonLd } from "@lib/util/product-structured-data"
import { getSiteOrigin, listCountryCodes, STORE_NAME } from "@lib/util/site"
import { buildRegionsReturnPolicies } from "@lib/util/store-policies"

export const dynamic = "force-static"
export const revalidate = 60

export async function generateMetadata(props: {
  params: Promise<{ countryCode: string }>
}): Promise<Metadata> {
  const { countryCode } = await props.params
  const [origin, regions] = await Promise.all([getSiteOrigin(), listRegions()])

  return {
    title: "Bellypet | Produtos premium para cães",
    description:
      "Descobre ração premium, brinquedos, acessórios e cuidados para cães em Bellypet.",
    alternates: {
      canonical: `${origin}/${countryCode}`,
      languages: {
        ...Object.fromEntries(
          listCountryCodes(regions).map((code) => [
            `en-${code.toUpperCase()}`,
            `${origin}/${code}`,
          ])
        ),
        "x-default": origin,
      },
    },
  }
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params

  const { countryCode } = params

  const region = await getRegion(countryCode)

  const { collections } = await listCollections({
    fields: "id, handle, title",
  })

  if (!collections || !region) {
    return null
  }

  const [origin, regions] = await Promise.all([getSiteOrigin(), listRegions()])
  const homeUrl = `${origin}/${countryCode}`
  const returnPolicies = buildRegionsReturnPolicies(regions)
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: STORE_NAME,
      url: origin,
      ...(returnPolicies.length
        ? { hasMerchantReturnPolicy: returnPolicies }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: STORE_NAME,
      url: homeUrl,
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${homeUrl}/search?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(structuredData) }}
      />
      <Hero />

      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#8a5a1b]">
            Porque os donos escolhem a Bellypet
          </p>
          <h2 className="text-3xl font-semibold text-ui-fg-base md:text-4xl">
            Saúde, alegria e qualidade para o teu cão
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Ração premium",
              text: "Formulações nutricionais pensadas para energia, pelagem e saúde digestiva.",
              accent: "from-[#ffe1b5] to-[#fff7ea]",
            },
            {
              title: "Brinquedos duradouros",
              text: "Materiais resistentes e ideias para brincar, aprender e fortalecer o vínculo.",
              accent: "from-[#dfeeff] to-[#f4f8ff]",
            },
            {
              title: "Entrega rápida",
              text: "Recebe em casa os essentials do dia a dia com praticidade e confiança.",
              accent: "from-[#e5f5ea] to-[#f4fbf6]",
            },
          ].map((item) => (
            <div
              key={item.title}
              className={`rounded-3xl border border-ui-border-base bg-gradient-to-br ${item.accent} p-6 shadow-sm`}
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-xl shadow-sm">
                {item.title.includes("Ração") ? "🐾" : item.title.includes("Brinquedos") ? "🎾" : "🚚"}
              </div>
              <h3 className="mb-3 text-xl font-semibold text-ui-fg-base">
                {item.title}
              </h3>
              <p className="text-base text-ui-fg-subtle">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-16">
        <div className="rounded-[32px] border border-[#f4d8a3] bg-[#fffaf2] p-8 shadow-sm md:p-10">
          <div className="grid gap-8 md:grid-cols-[1.3fr_0.7fr] md:items-center">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#8a5a1b]">
                Oferta especial
              </p>
              <h3 className="text-3xl font-semibold text-ui-fg-base md:text-4xl">
                Cuida do teu cão como ele cuida de ti.
              </h3>
            </div>
            <div className="flex flex-col items-start gap-3 md:items-end">
              <div className="text-3xl font-bold text-ui-fg-base">15% OFF</div>
              <a href="/products" className="inline-flex items-center rounded-full bg-[#111827] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1f2937]">
                Comprar agora
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="py-12">
        <ul className="flex flex-col gap-x-6">
          <FeaturedProducts collections={collections} region={region} />
        </ul>
      </div>
    </>
  )
}
