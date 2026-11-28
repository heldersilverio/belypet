import LocalizedClientLink from "@modules/common/components/localized-client-link"

const highlights = [
  "Ração premium selecionada",
  "Brinquedos resistentes",
  "Entrega rápida",
  "Compra 100% segura",
]

const Hero = () => {
  return (
    <section className="relative overflow-hidden border-b border-[#4763AE]/20 bg-gradient-to-br from-[#FFFFFF] via-[#EEF3FF] to-[#DCE6FF]">
      <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#4763AE]/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-24 h-[28rem] w-[28rem] rounded-full bg-[#071B4D]/15 blur-3xl" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
        <div className="flex flex-col items-center gap-6 text-center md:items-start md:text-left">
          <span className="rounded-full border border-[#4763AE]/25 bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#071B4D] shadow-sm">
            🐶 Tudo o que o teu cão merece, num só sítio
          </span>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#071B4D] md:text-6xl">
            Um cão feliz começa em{" "}
            <span className="text-[#4763AE]">cada detalhe</span>
          </h1>

          <p className="max-w-xl text-lg text-[#1A2A55] md:text-xl">
            Rações premium, brinquedos duradouros e acessórios confortáveis,
            escolhidos para dar mais energia, saúde e momentos de alegria ao teu
            melhor amigo.
          </p>

          <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
            <LocalizedClientLink
              href="/store"
              className="inline-flex items-center justify-center rounded-full bg-[#4763AE] px-8 py-4 text-base font-semibold text-[#FFFFFF] shadow-lg shadow-[#4763AE]/35 transition hover:-translate-y-0.5 hover:bg-[#071B4D] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#4763AE]/30"
            >
              Descobrir produtos
            </LocalizedClientLink>
            <LocalizedClientLink
              href="/gallery"
              className="inline-flex items-center justify-center rounded-full border-2 border-[#071B4D]/20 bg-[#FFFFFF] px-8 py-4 text-base font-semibold text-[#071B4D] transition hover:border-[#4763AE] hover:text-[#4763AE] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#4763AE]/30"
            >
              Ver coleções
            </LocalizedClientLink>
          </div>

          <ul className="mt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#1A2A55] md:justify-start">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#4763AE]/15 text-xs font-bold text-[#071B4D]">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="relative mx-auto hidden w-full max-w-md md:block"
          aria-hidden="true"
        >
          <div className="relative aspect-square overflow-hidden rounded-[48px] bg-[#FFFFFF]/90 shadow-xl ring-1 ring-[#4763AE]/25">
            <img
              src="/lulu.jpeg"
              alt="Lulu, o nosso cão"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -left-6 top-10 rounded-2xl bg-[#FFFFFF] px-4 py-3 text-sm font-medium text-[#071B4D] shadow-lg">
            🦴 Snacks naturais
          </div>
          <div className="absolute -right-4 bottom-12 rounded-2xl bg-[#FFFFFF] px-4 py-3 text-sm font-medium text-[#071B4D] shadow-lg">
            🎾 Diversão garantida
          </div>
          <div className="absolute -bottom-5 left-8 rounded-full bg-[#071B4D] px-5 py-2 text-sm font-bold text-[#FFFFFF] shadow-lg">
            -15% na 1.ª compra
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
