import {
  AbstractNotificationProviderService,
  MedusaError,
} from '@medusajs/framework/utils'
import type {
  ProviderSendNotificationDTO,
  ProviderSendNotificationResultsDTO,
} from '@medusajs/framework/types'

export type MailgunOptions = {
  api_key: string
  domain: string
  from: string
  url?: string
}

export default class MailgunNotificationService extends AbstractNotificationProviderService {
  static identifier = 'mailgun'

  private readonly options: MailgunOptions

  constructor(_container: Record<string, unknown>, options: MailgunOptions) {
    super()
    this.options = options
  }

  static validateOptions(options: Record<string, unknown>) {
    for (const key of ['api_key', 'domain', 'from']) {
      if (!options[key]) {
        throw new MedusaError(
          MedusaError.Types.INVALID_DATA,
          `Mailgun: a opcao "${key}" e obrigatoria (verifica MAILGUN_* no .env).`
        )
      }
    }
  }

  async send(
    notification: ProviderSendNotificationDTO
  ): Promise<ProviderSendNotificationResultsDTO> {
    const { api_key, domain, from, url } = this.options
    const baseUrl = (url || 'https://api.mailgun.net').replace(/\/$/, '')
    const data = (notification.data || {}) as Record<string, unknown>

    const subject = notification.content?.subject ?? (data.subject as string | undefined)
    const html = notification.content?.html ?? (data.html as string | undefined)
    const text = notification.content?.text ?? (data.text as string | undefined)

    if (!subject || (!html && !text)) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        'Mailgun: a notificacao precisa de subject e de html ou text.'
      )
    }

    const form = new FormData()
    form.append('from', notification.from || from)
    form.append('to', notification.to)
    form.append('subject', subject)
    if (html) form.append('html', html)
    if (text) form.append('text', text)

    for (const attachment of notification.attachments || []) {
      form.append(
        'attachment',
        new Blob([Buffer.from(attachment.content, 'base64')], {
          type: attachment.content_type || 'application/octet-stream',
        }),
        attachment.filename
      )
    }

    const response = await fetch(`${baseUrl}/v3/${domain}/messages`, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${Buffer.from(`api:${api_key}`).toString('base64')}`,
      },
      body: form,
    })

    if (!response.ok) {
      const body = await response.text().catch(() => '')
      throw new MedusaError(
        MedusaError.Types.UNEXPECTED_STATE,
        `Mailgun: falha ao enviar email (${response.status}) ${body}`
      )
    }

    const result = (await response.json().catch(() => ({}))) as { id?: string }
    return { id: result.id }
  }
}
