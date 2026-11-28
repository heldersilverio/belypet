import { ExecArgs } from '@medusajs/framework/types'
import { Modules } from '@medusajs/framework/utils'

export default async function testEmail({ container }: ExecArgs) {
  const notification = container.resolve(Modules.NOTIFICATION)
  await notification.createNotifications({
    to: 'helder.m.silverio@gmail.com',
    channel: 'email',
    template: 'test',
    content: { subject: 'Teste Medusa + Mailgun', html: '<p>Funciona!</p>' },
  })
  console.log('Email enviado')
}