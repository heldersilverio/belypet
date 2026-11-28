import { Metadata } from "next"

import { STORE_NAME } from "@lib/util/site"
import { PlaceholderNotice, PolicyPage } from "@modules/policies/templates"

export const dynamic = "force-static"
export const revalidate = 60

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: `Como ${STORE_NAME} coleta e utiliza dados pessoais.`,
}

export default function PrivacyPage() {
  return (
    <PolicyPage title="Política de Privacidade">
      <PlaceholderNotice />
      <p>
        {STORE_NAME} coleta as informações que você fornece no checkout, como
        seu nome, endereço de e-mail e endereço de entrega, para processar e entregar
        seu pedido.
      </p>
      <p>
        Os dados de pagamento são tratados pelo nosso provedor de pagamento e não são armazenados
        pela loja. Cookies são usados para manter seu carrinho e sua sessão de login.
      </p>
    </PolicyPage>
  )
}
