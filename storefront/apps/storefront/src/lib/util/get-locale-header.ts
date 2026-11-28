import { getLocale } from "@lib/data/locale-actions"

export async function getLocaleHeader() {
  if (typeof window !== "undefined") {
    const locale = document.cookie
      .split("; ")
      .find((row) => row.startsWith("_medusa_locale="))
      ?.split("=")[1]

    return {
      "x-medusa-locale": locale ?? null,
    } as const
  }

  const locale = await getLocale()
  return {
    "x-medusa-locale": locale,
  } as const
}
