import type { SubscriberArgs, SubscriberConfig } from "@medusajs/framework"
import { Modules } from "@medusajs/framework/utils"

type PasswordResetEventData = {
  token?: string
  entity_id?: string
  email?: string
}

const getStorefrontBaseUrl = () =>
  (process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:8000").replace(/\/$/, "")

const getDefaultCountryCode = () => process.env.DEFAULT_COUNTRY_CODE || "pt"

const buildResetLink = (email: string, token: string) => {
  const base = getStorefrontBaseUrl()
  const countryCode = getDefaultCountryCode()

  const url = new URL(`${base}/${countryCode}/reset-password`)
  url.searchParams.set("token", token)
  url.searchParams.set("email", email)

  return url.toString()
}

export default async function passwordResetSubscriber({
  event,
  container,
}: SubscriberArgs<PasswordResetEventData>) {
  const logger = container.resolve("logger")
  const notification = container.resolve(Modules.NOTIFICATION)

  const token = event.data?.token
  const email = event.data?.entity_id || event.data?.email

  if (!token || !email) {
    logger.warn(
      `[password-reset] Missing token/email on ${event.name}. data=${JSON.stringify(event.data || {})}`
    )
    return
  }

  const resetLink = buildResetLink(email, token)

  logger.info(`[password-reset] Sending password reset email to ${email}`)

  await notification.createNotifications({
    to: email,
    channel: "email",
    template: "password-reset",
    content: {
      subject: "Recuperação de palavra-passe",
      text: `Recebemos um pedido para redefinir a sua palavra-passe. Use este link: ${resetLink}`,
      html: `<p>Recebemos um pedido para redefinir a sua palavra-passe.</p><p><a href="${resetLink}">Clique aqui para redefinir</a></p><p>Se não foi você, ignore este e-mail.</p>`,
    },
    data: {
      reset_link: resetLink,
      token,
      email,
      source_event: event.name,
    },
  })

  logger.info(`[password-reset] Password reset email queued for ${email}`)
}

export const config: SubscriberConfig = {
  event: "auth.password_reset",
}
