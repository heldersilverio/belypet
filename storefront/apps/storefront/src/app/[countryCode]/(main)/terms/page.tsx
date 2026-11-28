import { Metadata } from "next"

import { STORE_NAME } from "@lib/util/site"
import { PlaceholderNotice, PolicyPage } from "@modules/policies/templates"

export const dynamic = "force-static"
export const revalidate = 60

export const metadata: Metadata = {
  title: "Termos de serviço",
  description: `Termos que se aplicam às compras na ${STORE_NAME}.`,
}

export default function TermsPage() {
  return (
    <PolicyPage title="Termos de serviço">
      <PlaceholderNotice />
      <p>
        Os produtos, preços e demais informações
        apresentados são fictícios e servem apenas para fins de demonstração.
      </p>
      <p>
        Ao navegar na {STORE_NAME}, você concorda com estes termos. Nenhuma oferta,
        cobrança ou transação comercial real é realizada nesta loja.
      </p>
    </PolicyPage>
  )
}
