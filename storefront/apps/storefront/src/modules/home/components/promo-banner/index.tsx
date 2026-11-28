import LocalizedClientLink from "@modules/common/components/localized-client-link"

const PromoBanner = () => (
  <section className="mx-auto max-w-7xl px-6 pb-16">
    <div className="relative overflow-hidden rounded-[32px] bg-ink p-8 text-white shadow-lg md:p-12">
      <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-500/40 blur-3xl" />
      <div className="relative grid gap-8 md:grid-cols-[1.4fr_0.6fr] md:items-center">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-brand-300">
            Oferta de boas-vindas
          </p>
          <h2 className="text-3xl font-bold leading-tight md:text-4xl">
            Cuida do teu cão como ele cuida de ti.
          </h2>
          <p className="mt-3 max-w-xl text-base text-white/80">
            Aproveita 15% de desconto na tua primeira compra e descobre porque
            tantos donos já escolheram a Bellypet.
          </p>
        </div>
        <div className="flex flex-col items-start gap-4 md:items-end">
          <div className="text-5xl font-extrabold text-brand-400">-15%</div>
          <LocalizedClientLink
            href="/store"
            className="inline-flex items-center rounded-full bg-brand-500 px-8 py-4 text-base font-semibold text-ink transition hover:bg-brand-400 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-300"
          >
            Aproveitar agora
          </LocalizedClientLink>
        </div>
      </div>
    </div>
  </section>
)

export default PromoBanner
