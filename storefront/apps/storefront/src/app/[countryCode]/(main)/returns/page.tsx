import { Metadata } from "next"

import { getStorePolicies } from "@lib/data/store-policies"
import { PoliciesUnavailable, PolicyPage } from "@modules/policies/templates"

export const dynamic = "force-static"
export const revalidate = 60

export const metadata: Metadata = {
  title: "Política de Devolução",
  description: "Como devolver itens e obter um reembolso.",
}

export default async function ReturnsPage(props: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await props.params
  const { current } = await getStorePolicies(countryCode)

  return (
    <PolicyPage title="Política de Devolução">
      {current ? (
        <>
          <p>
            Este é um exercício académico.  Se fosse um site real, você poderia devolver os itens dentro de {current.returnWindowDays} dias após
            a entrega. Os itens são devolvidos por correio, em caráter apenas demonstrativo.
          </p>
          <p>
            {current.freeReturns
              ? "O frete da devolução é gratuito."
              : "O frete da devolução seria pago pelo cliente."}
          </p>
        </>
      ) : (
        <PoliciesUnavailable />
      )}
    </PolicyPage>
  )
}
