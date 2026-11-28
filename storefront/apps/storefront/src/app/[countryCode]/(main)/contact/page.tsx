import { Metadata } from "next"

import { STORE_NAME } from "@lib/util/site"
import { PlaceholderNotice, PolicyPage } from "@modules/policies/templates"

export const dynamic = "force-static"
export const revalidate = 60

export const metadata: Metadata = {
  title: "Contacto",
  description: `Como contactar ${STORE_NAME}.`,
}

export default function ContactPage() {
  return (
    <PolicyPage title="Contacto">
      <PlaceholderNotice />
      <p>
        Dúvidas sobre um pedido, envio ou devolução? Contacte o serviço de atendimento ao cliente da {STORE_NAME} e inclua o número do seu pedido.
      </p>
    </PolicyPage>
  )
}
