"use client"

import { updateCustomerPassword } from "@lib/data/customer"
import Input from "@modules/common/components/input"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Button } from "@modules/common/components/ui"
import { useParams, useSearchParams } from "next/navigation"
import { useState } from "react"

type ResetState = "idle" | "submitting" | "success" | "error"

const ResetPassword = () => {
  const { countryCode } = useParams<{ countryCode: string }>()
  const searchParams = useSearchParams()

  const token = searchParams.get("token")
  const email = searchParams.get("email")

  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [state, setState] = useState<ResetState>("idle")
  const [message, setMessage] = useState<string | null>(null)

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setMessage(null)

    if (!token || !email) {
      setState("error")
      setMessage("Link inválido: token ou email em falta.")
      return
    }

    if (!password || password.length < 8) {
      setState("error")
      setMessage("A palavra-passe deve ter pelo menos 8 caracteres.")
      return
    }

    if (password !== confirmPassword) {
      setState("error")
      setMessage("As palavras-passe não coincidem.")
      return
    }

    setState("submitting")

    try {
      await updateCustomerPassword(email, password, token)
      setState("success")
      setMessage("Palavra-passe atualizada com sucesso. Já pode iniciar sessão.")
    } catch (error) {
      setState("error")
      setMessage(error instanceof Error ? error.message : String(error))
    }
  }

  if (!token || !email) {
    return (
      <div className="max-w-sm w-full flex flex-col items-center text-center gap-y-4">
        <h1 className="text-large-semi uppercase">Redefinir palavra-passe</h1>
        <p className="text-base-regular text-ui-fg-base">
          Este link é inválido ou está incompleto.
        </p>
        <LocalizedClientLink href="/account">
          <Button variant="secondary">Ir para iniciar sessão</Button>
        </LocalizedClientLink>
      </div>
    )
  }

  return (
    <div
      className="max-w-sm w-full flex flex-col items-center"
      data-testid="reset-password-page"
    >
      <h1 className="text-large-semi uppercase mb-4">Redefinir palavra-passe</h1>
      <p className="text-center text-base-regular text-ui-fg-base mb-6">
        Defina uma nova palavra-passe para {email}.
      </p>

      <form className="w-full" onSubmit={onSubmit}>
        <div className="flex flex-col w-full gap-y-2">
          <Input
            label="Nova palavra-passe"
            name="new_password"
            type="password"
            autoComplete="new-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            data-testid="new-password-input"
          />
          <Input
            label="Confirmar palavra-passe"
            name="confirm_password"
            type="password"
            autoComplete="new-password"
            required
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            data-testid="confirm-password-input"
          />
        </div>

        {message && (
          <p
            className={`mt-3 text-small-regular ${
              state === "success" ? "text-ui-fg-base" : "text-rose-500"
            }`}
            data-testid="reset-password-message"
          >
            {message}
          </p>
        )}

        <Button
          type="submit"
          variant="primary"
          className="w-full mt-6"
          isLoading={state === "submitting"}
          data-testid="reset-password-submit"
        >
          Guardar nova palavra-passe
        </Button>
      </form>

      {state === "success" && (
        <LocalizedClientLink
          href={`/${countryCode}/account`}
          className="mt-4 underline text-small-regular"
        >
          Iniciar sessão agora
        </LocalizedClientLink>
      )}
    </div>
  )
}

export default ResetPassword
