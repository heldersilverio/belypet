import { revalidateTag } from "next/cache"
import { NextRequest, NextResponse } from "next/server"

const parseTags = (value: string | null): string[] => {
  if (!value) {
    return []
  }

  return value
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
}

const unique = (values: string[]) => [...new Set(values)]

const getSecret = (req: NextRequest, bodySecret?: string) =>
  bodySecret ??
  req.nextUrl.searchParams.get("secret") ??
  req.headers.get("x-revalidate-secret")

const getRequestTags = async (req: NextRequest): Promise<string[]> => {
  const queryTags = [
    ...parseTags(req.nextUrl.searchParams.get("tags")),
    ...req.nextUrl.searchParams.getAll("tags"),
  ]

  if (req.method !== "POST") {
    return unique(queryTags)
  }

  let json: { tags?: string[] | string; secret?: string } | null = null

  try {
    json = await req.json()
  } catch {
    return unique(queryTags)
  }

  const bodyTags = Array.isArray(json?.tags)
    ? json.tags
    : parseTags(typeof json?.tags === "string" ? json.tags : null)

  return unique([...queryTags, ...bodyTags])
}

const validateSecret = (expected: string | undefined, received: string | null) => {
  if (!expected) {
    return {
      ok: false,
      message:
        "REVALIDATE_SECRET is not configured in the storefront environment.",
      status: 500,
    }
  }

  if (!received || received !== expected) {
    return { ok: false, message: "Unauthorized", status: 401 }
  }

  return { ok: true, message: "ok", status: 200 }
}

const revalidate = async (req: NextRequest) => {
  const expectedSecret = process.env.REVALIDATE_SECRET
  let bodySecret: string | undefined

  if (req.method === "POST") {
    try {
      const clone = req.clone()
      const parsed = (await clone.json()) as { secret?: string } | null
      bodySecret = parsed?.secret
    } catch {}
  }

  const receivedSecret = getSecret(req, bodySecret)
  const auth = validateSecret(expectedSecret, receivedSecret)

  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.message }, { status: auth.status })
  }

  const tags = await getRequestTags(req)

  if (tags.length === 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Missing tags. Use ?tags=categories,collections or POST { tags: [] }.",
      },
      { status: 400 }
    )
  }

  tags.forEach((tag) => revalidateTag(tag, "max"))

  return NextResponse.json({ ok: true, revalidated: tags })
}

export async function GET(req: NextRequest) {
  return revalidate(req)
}

export async function POST(req: NextRequest) {
  return revalidate(req)
}
