import { login, requestPasswordReset } from "@lib/data/customer"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import Input from "@modules/common/components/input"
import { useActionState, useState } from "react"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Login = ({ setCurrentView }: Props) => {
  const [message, formAction] = useActionState(login, null)
  const [showForgotPassword, setShowForgotPassword] = useState(false)
  const [resetEmail, setResetEmail] = useState("")
  const [resetMessage, setResetMessage] = useState<string | null>(null)
  const [resetError, setResetError] = useState<string | null>(null)
  const [isSendingReset, setIsSendingReset] = useState(false)

  const onRequestPasswordReset = async () => {
    setResetMessage(null)
    setResetError(null)

    if (!resetEmail.trim()) {
      setResetError("Informe o seu e-mail para recuperar a palavra-passe.")
      return
    }

    setIsSendingReset(true)

    try {
      await requestPasswordReset(resetEmail.trim())
      setResetMessage(
        "Se o e-mail existir, enviaremos um link para redefinir a palavra-passe."
      )
    } catch (error) {
      setResetError(error instanceof Error ? error.message : String(error))
    } finally {
      setIsSendingReset(false)
    }
  }

  return (
    <div
      className="max-w-sm w-full flex flex-col items-center"
      data-testid="login-page"
    >
      <h1 className="text-large-semi uppercase mb-6">Bem vindo</h1>
      <p className="text-center text-base-regular text-ui-fg-base mb-8">
        Inicie sessão para aceder a uma experiência de compra melhorada.
      </p>
      {message?.state === "verification_required" && (
        <div
          className="w-full mb-6 text-center text-base-regular text-ui-fg-base bg-ui-bg-subtle border border-ui-border-base rounded-rounded p-4"
          data-testid="login-verification-message"
        >
          Enviámos um link de verificação para <strong>{message.email}</strong>.
          Por favor, verifique o seu email e clique no link para continuar.
        </div>
      )}
      <form className="w-full" action={formAction}>
        <div className="flex flex-col w-full gap-y-2">
          <Input
            label="Email"
            name="email"
            type="email"
            title="Enter a valid email address."
            autoComplete="email"
            required
            data-testid="email-input"
          />
          <Input
            label="Password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            data-testid="password-input"
          />
        </div>
        <button
          type="button"
          className="mt-3 text-small-regular underline text-ui-fg-base hover:text-ui-fg-interactive"
          onClick={() => setShowForgotPassword((prev) => !prev)}
          data-testid="forgot-password-toggle"
        >
          Esqueci-me da palavra-passe
        </button>

        {showForgotPassword && (
          <div className="mt-4 p-4 border border-ui-border-base rounded-rounded bg-ui-bg-subtle">
            <p className="text-small-regular text-ui-fg-base mb-3">
              Introduza o seu e-mail para receber o link de recuperação.
            </p>
            <Input
              label="Email"
              name="forgot_password_email"
              type="email"
              value={resetEmail}
              onChange={(event) => setResetEmail(event.target.value)}
              data-testid="forgot-password-email-input"
            />
            <button
              type="button"
              className="mt-3 underline text-small-regular text-ui-fg-base hover:text-ui-fg-interactive disabled:opacity-50"
              onClick={onRequestPasswordReset}
              disabled={isSendingReset}
              data-testid="forgot-password-submit"
            >
              {isSendingReset ? "A enviar..." : "Enviar link de recuperação"}
            </button>
            {resetMessage && (
              <p
                className="mt-2 text-small-regular text-ui-fg-base"
                data-testid="forgot-password-success"
              >
                {resetMessage}
              </p>
            )}
            {resetError && (
              <p
                className="mt-2 text-small-regular text-rose-500"
                data-testid="forgot-password-error"
              >
                {resetError}
              </p>
            )}
          </div>
        )}

        <ErrorMessage
          error={message?.state === "error" ? message.error : null}
          data-testid="login-error-message"
        />
        <SubmitButton data-testid="sign-in-button" className="w-full mt-6">
          Iniciar sessão
        </SubmitButton>
      </form>
      <span className="text-center text-ui-fg-base text-small-regular mt-6">
        Não tem conta?{" "}
        <button
          onClick={() => setCurrentView(LOGIN_VIEW.REGISTER)}
          className="underline"
          data-testid="register-button"
        >
          Registe-se
        </button>
        .
      </span>
    </div>
  )
}

export default Login
