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
    next: { tags: ["categories"] },
  }
}

export const listCategories = async (query?: Record<string, unknown>) => {
  const { cache, next } = getCatalogCacheConfig()

  const limit = query?.limit || 100

  return sdk.client
    .fetch<{ product_categories: HttpTypes.StoreProductCategory[] }>(
      "/store/product-categories",
      {
        query: {
          fields:
            "*category_children, *products, *parent_category, *parent_category.parent_category",
          limit,
          ...query,
        },
        next,
        cache,
      }
    )
    .then(({ product_categories }) => product_categories)
}

export const getCategoryByHandle = async (categoryHandle: string[]) => {
  const handle = `${categoryHandle.join("/")}`
  const { cache, next } = getCatalogCacheConfig()

  return sdk.client
    .fetch<HttpTypes.StoreProductCategoryListResponse>(
      `/store/product-categories`,
      {
        query: {
          fields: "*category_children, *products",
          handle,
        },
        next,
        cache,
      }
    )
    .then(({ product_categories }) => product_categories[0])
}
