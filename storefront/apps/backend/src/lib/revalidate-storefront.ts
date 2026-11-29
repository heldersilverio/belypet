type RevalidatePayload = {
  tags: string[]
  sourceEvent?: string
}

const DEFAULT_REVALIDATE_URL = "http://127.0.0.1:8000/api/revalidate"

export async function revalidateStorefrontTags({
  tags,
  sourceEvent,
}: RevalidatePayload) {
  const url = process.env.STOREFRONT_REVALIDATE_URL || DEFAULT_REVALIDATE_URL
  const secret = process.env.REVALIDATE_SECRET

  if (!secret) {
    throw new Error(
      "REVALIDATE_SECRET is required to call storefront revalidation API"
    )
  }

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-revalidate-secret": secret,
    },
    body: JSON.stringify({
      tags,
      sourceEvent,
    }),
  })

  if (!response.ok) {
    const details = await response.text().catch(() => "")
    throw new Error(
      `Storefront revalidation failed (${response.status}): ${details}`
    )
  }
}
