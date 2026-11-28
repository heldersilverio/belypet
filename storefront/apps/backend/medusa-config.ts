import { loadEnv, defineConfig, Modules } from '@medusajs/framework/utils'

loadEnv(process.env.NODE_ENV || 'development', process.cwd())

// URL publica do backend (a que o browser consegue aceder). Sem isto, o file-local
// grava URLs como http://localhost:9000/static/..., que nao existem fora do container.
const PUBLIC_BACKEND_URL = (
  process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || 'http://localhost:9000'
).replace(/\/$/, '')

module.exports = defineConfig({
  modules: [
    ...(process.env.MAILGUN_API_KEY
      ? [
          {
            key: Modules.NOTIFICATION,
            resolve: '@medusajs/medusa/notification',
            options: {
              providers: [
                {
                  resolve: './src/modules/mailgun-notification',
                  id: 'mailgun',
                  options: {
                    channels: ['email'],
                    api_key: process.env.MAILGUN_API_KEY,
                    domain: process.env.MAILGUN_DOMAIN,
                    from: process.env.MAILGUN_FROM,
                    url: process.env.MAILGUN_URL,
                  },
                },
              ],
            },
          },
        ]
      : []),
    {
      key: Modules.FILE,
      resolve: '@medusajs/medusa/file',
      options: {
        providers: [
          {
            resolve: '@medusajs/medusa/file-local',
            id: 'local',
            options: {
              backend_url: `${PUBLIC_BACKEND_URL}/static`,
            },
          },
        ],
      },
    },
  ],
  projectConfig: {
    databaseUrl: process.env.DATABASE_URL,
    redisUrl: process.env.REDIS_URL,
    http: {
      storeCors: process.env.STORE_CORS!,
      adminCors: process.env.ADMIN_CORS!,
      authCors: process.env.AUTH_CORS!,
      jwtSecret: process.env.JWT_SECRET,
      cookieSecret: process.env.COOKIE_SECRET,
    }
  }
})
