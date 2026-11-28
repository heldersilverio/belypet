const benefits = [
  {
    icon: "🚚",
    title: "Entrega rápida",
    text: "Recebe em casa os essenciais do teu cão sem complicações.",
  },
  {
    icon: "🔒",
    title: "Pagamento seguro",
    text: "Compra com confiança, com os teus dados sempre protegidos.",
  },
  {
    icon: "↩️",
    title: "Devoluções simples",
    text: "Não ficaste satisfeito? Consulta a nossa política de devoluções.",
  },
  {
    icon: "💬",
    title: "Apoio próximo",
    text: "Uma equipa de apaixonados por animais pronta para ajudar.",
  },
]

const Benefits = () => (
  <section className="border-b border-brand-100 bg-white">
    <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-8 md:grid-cols-4">
      {benefits.map((item) => (
        <li key={item.title} className="flex items-start gap-3">
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-xl"
            aria-hidden="true"
          >
            {item.icon}
          </span>
          <div>
            <p className="font-semibold text-ink">{item.title}</p>
            <p className="text-sm text-ink-soft">{item.text}</p>
          </div>
        </li>
      ))}
    </ul>
  </section>
)

export default Benefits
