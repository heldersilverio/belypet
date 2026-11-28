"use server"

import { sdk } from "@lib/config"
import { HttpTypes } from "@medusajs/types"
import { getCacheOptions } from "./cookies"

const REGIONS_REVALIDATE_SECONDS = 60

export const listRegions = async () => {
  const next = {
    ...(await getCacheOptions("regions")),
    revalidate: REGIONS_REVALIDATE_SECONDS,
  }

  return await sdk.client
    .fetch<{ regions: HttpTypes.StoreRegion[] }>(`/store/regions`, {
      method: "GET",
      next,
    })
    .then(({ regions }) => regions)
}

export const retrieveRegion = async (id: string) => {
  const next = {
    ...(await getCacheOptions(["regions", id].join("-"))),
    revalidate: REGIONS_REVALIDATE_SECONDS,
  }

  return await sdk.client
    .fetch<{ region: HttpTypes.StoreRegion }>(`/store/regions/${id}`, {
      method: "GET",
      next,
    })
    .then(({ region }) => region)
}

export const getRegion = async (countryCode: string) => {
  const regions = await listRegions()

  if (!regions) {
    return null
  }

  const code = countryCode || "us"

  return regions.find((region) =>
    region.countries?.some((c) => c?.iso_2 === code)
  )
}
