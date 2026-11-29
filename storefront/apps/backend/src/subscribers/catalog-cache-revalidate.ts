import type { SubscriberArgs, SubscriberConfig } from "@medusajs/framework"
import { revalidateStorefrontTags } from "../lib/revalidate-storefront"

const CATEGORY_EVENTS = [
  "product-category.created",
  "product-category.updated",
  "product-category.deleted",
]

const COLLECTION_EVENTS = [
  "product-collection.created",
  "product-collection.updated",
  "product-collection.deleted",
]

const PRODUCT_EVENTS = [
  "product.created",
  "product.updated",
  "product.deleted",
]

const EVENT_TAGS: Record<string, string[]> = {
  ...Object.fromEntries(CATEGORY_EVENTS.map((eventName) => [eventName, ["categories", "products"]])),
  ...Object.fromEntries(COLLECTION_EVENTS.map((eventName) => [eventName, ["collections", "products"]])),
  ...Object.fromEntries(PRODUCT_EVENTS.map((eventName) => [eventName, ["products"]])),
}

export default async function catalogCacheRevalidateHandler({
  event,
  container,
}: SubscriberArgs) {
  const logger = container.resolve("logger")
  const tags = EVENT_TAGS[event.name]

  if (!tags) {
    return
  }

  try {
    await revalidateStorefrontTags({ tags, sourceEvent: event.name })
    logger.info(
      `[catalog-cache-revalidate] Revalidated storefront tags=${tags.join(",")} after ${event.name}`
    )
  } catch (error) {
    logger.error(
      `[catalog-cache-revalidate] Failed after ${event.name}: ${error instanceof Error ? error.message : String(error)}`
    )
  }
}

export const config: SubscriberConfig = {
  event: [...CATEGORY_EVENTS, ...COLLECTION_EVENTS, ...PRODUCT_EVENTS],
}
