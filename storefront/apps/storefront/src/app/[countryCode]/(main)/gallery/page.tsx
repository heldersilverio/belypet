import { Metadata } from "next"
import { readdir } from "fs/promises"
import path from "path"

// Images are read from `public/gallery`. Drop files there to show them.
const GALLERY_DIR = path.join(process.cwd(), "public", "gallery")
const IMAGE_EXTENSIONS = /\.(avif|gif|jpe?g|png|svg|webp)$/i

// Images that live elsewhere in `public/` and are shown in the gallery as-is.
const EXTRA_IMAGES = ["/transferir.webp"]

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Gallery",
  description: "Image gallery.",
}

async function getGalleryImages(): Promise<string[]> {
  try {
    const files = await readdir(GALLERY_DIR)
    const folderImages = files
      .filter((file) => IMAGE_EXTENSIONS.test(file))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((file) => `/gallery/${encodeURIComponent(file)}`)
    return [...EXTRA_IMAGES, ...folderImages]
  } catch {
    return EXTRA_IMAGES
  }
}

export default async function GalleryPage() {
  const images = await getGalleryImages()

  return (
    <div className="content-container py-12" data-testid="gallery-page">
      <h1 className="mb-8 text-2xl font-semibold">Gallery</h1>

      {images.length === 0 ? (
        <p className="text-gray-500">No images yet.</p>
      ) : (
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {images.map((src) => (
            <li
              key={src}
              className="aspect-square overflow-hidden rounded-2xl bg-gray-100"
            >
              <a href={src} target="_blank" rel="noopener noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={decodeURIComponent(src.split("/").pop() ?? "").replace(
                    /\.[^.]+$/,
                    ""
                  )}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
