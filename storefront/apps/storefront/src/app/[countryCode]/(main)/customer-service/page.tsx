import { Metadata } from "next"

import { STORE_NAME } from "@lib/util/site"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { PolicyPage } from "@modules/policies/templates"

export const dynamic = "force-static"
export const revalidate = 60

export const metadata: Metadata = {
  title: "Apoio ao cliente",
  description: `Ajuda e apoio aos clientes ${STORE_NAME}.`,
}

const TOPICS = [
  {
    href: "/shipping",
    title: "Informações de envio",
    description: "Custos de envio, tempos de preparação e de entrega.",
  },
  {
    href: "/returns",
    title: "Política de devoluções",
    description: "Como devolver um artigo e obter o reembolso.",
  },
  {
    href: "/account/orders",
    title: "Acompanhar a encomenda",
    description: "Consulte o estado das suas encomendas na sua conta.",
  },
  {
    href: "/terms",
    title: "Termos de serviço",
    description: "Os termos que se aplicam às suas compras.",
  },
  {
    href: "/privacy",
    title: "Política de privacidade",
    description: "Como tratamos os seus dados pessoais.",
  },
  {
    href: "/contact",
    title: "Contacte-nos",
    description: "Fale com a nossa equipa de apoio.",
  },
]

const FAQ = [
  {
    question: "Como posso acompanhar a minha encomenda?",
    answer:
      "Inicie sessão na sua conta e abra Encomendas para ver o estado de cada compra.",
  },
  {
    question: "Posso alterar ou cancelar a minha encomenda?",
    answer:
      "Contacte o apoio ao cliente o mais depressa possível, indicando o número da encomenda. As encomendas já enviadas não podem ser alteradas.",
  },
  {
    question: "Como devolvo um artigo?",
    answer:
      "Consulte a política de devoluções para ver as condições e instruções e depois contacte-nos com o número da encomenda.",
  },
  {
    question: "Que opções de pagamento e envio estão disponíveis?",
    answer:
      "Os métodos de pagamento e de envio disponíveis, bem como os custos finais, são apresentados no checkout.",
  },
]

export default function CustomerServicePage() {
  return (
    <PolicyPage title="Apoio ao cliente">
      <p>
        Precisa de ajuda com uma encomenda? Encontre as respostas abaixo ou
        contacte o apoio ao cliente {STORE_NAME}, indicando o número da
        encomenda.
      </p>

      <ul className="grid grid-cols-1 small:grid-cols-2 gap-4">
        {TOPICS.map((topic) => (
          <li key={topic.href}>
            <LocalizedClientLink
              href={topic.href}
              className="flex flex-col gap-1 h-full border border-ui-border-base rounded-rounded p-4 hover:bg-ui-bg-subtle"
              data-testid="customer-service-topic"
            >
              <span className="txt-medium-plus">{topic.title}</span>
              <span className="text-ui-fg-subtle txt-small">
                {topic.description}
              </span>
            </LocalizedClientLink>
          </li>
        ))}
      </ul>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl-semi">Perguntas frequentes</h2>
        <dl className="flex flex-col gap-4">
          {FAQ.map((item) => (
            <div key={item.question} className="flex flex-col gap-1">
              <dt className="txt-medium-plus">{item.question}</dt>
              <dd className="text-ui-fg-subtle">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    </PolicyPage>
  )
}
