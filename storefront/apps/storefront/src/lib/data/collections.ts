"use server"

import { sdk } from "@lib/config"
import { HttpTypes } from "@medusajs/types"
const isDev = process.env.NODE_ENV === "development"

const getCatalogCacheConfig = () => {
  if (isDev) {
    return {
      cache: "no-store" as const,
      next: undefined,
    }
  }

  return {
    cache: "force-cache" as const,
    next: { tags: ["collections"] },
  }
}

export const retrieveCollection = async (id: string) => {
  const { cache, next } = getCatalogCacheConfig()

  return await sdk.client
    .fetch<{ collection: HttpTypes.StoreCollection }>(
      `/store/collections/${id}`,
      {
        next,
        cache,
      }
    )
    .then(({ collection }) => collection)
}

export const listCollections = async (
  queryParams: Record<string, string> = {}
): Promise<{ collections: HttpTypes.StoreCollection[]; count: number }> => {
  const { cache, next } = getCatalogCacheConfig()

  queryParams.limit = queryParams.limit || "100"
  queryParams.offset = queryParams.offset || "0"

  return await sdk.client
    .fetch<{ collections: HttpTypes.StoreCollection[]; count: number }>(
      "/store/collections",
      {
        query: queryParams,
        next,
        cache,
      }
    )
    .then(({ collections }) => ({ collections, count: collections.length }))
}

export const getCollectionByHandle = async (
  handle: string
): Promise<HttpTypes.StoreCollection | null> => {
  const { cache, next } = getCatalogCacheConfig()

  return await sdk.client
    .fetch<HttpTypes.StoreCollectionListResponse>(`/store/collections`, {
      query: { handle, fields: "*products" },
      next,
      cache,
    })
    .then(({ collections }) => collections[0] || null)
}
