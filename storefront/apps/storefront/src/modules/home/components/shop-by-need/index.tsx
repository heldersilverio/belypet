import LocalizedClientLink from "@modules/common/components/localized-client-link"

const needs = [
  {
    icon: "🍖",
    title: "Alimentação",
    text: "Nutrição premium para energia, pelagem e digestão saudáveis.",
  },
  {
    icon: "🎾",
    title: "Brincar",
    text: "Brinquedos resistentes que estimulam e fortalecem o vínculo.",
  },
  {
    icon: "🛏️",
    title: "Conforto",
    text: "Camas, mantas e acessórios para descansos de sonho.",
  },
  {
    icon: "🦮",
    title: "Passeio",
    text: "Coleiras, peitorais e guias seguros e confortáveis.",
  },
]

const ShopByNeed = () => (
  <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
    <div className="mb-10 text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-brand-700">
        Compra por necessidade
      </p>
      <h2 className="text-3xl font-bold text-ink md:text-4xl">
        O que procura o teu cão hoje?
      </h2>
    </div>

    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {needs.map((item) => (
        <LocalizedClientLink
          key={item.title}
          href="/store"
          className="group rounded-3xl border border-brand-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-300"
        >
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-2xl transition group-hover:bg-brand-100">
            {item.icon}
          </div>
          <h3 className="mb-2 text-xl font-semibold text-ink">{item.title}</h3>
          <p className="mb-4 text-base text-ink-soft">{item.text}</p>
          <span className="text-sm font-semibold text-brand-700">
            Ver produtos{" "}
            <span className="inline-block transition group-hover:translate-x-1">
              →
            </span>
          </span>
        </LocalizedClientLink>
      ))}
    </div>
  </section>
)

export default ShopByNeed
