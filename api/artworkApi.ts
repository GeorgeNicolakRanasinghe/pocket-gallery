import { Artwork, ArtworkResponse } from "../types/artwork";

const BASE_URL =
  "https://openaccess-api.clevelandart.org/api/artworks";

export const PAGE_SIZE = 20;
export const DATA_SAVER_PAGE_SIZE = 5;

export async function searchArtworks(
  query: string,
  skip: number,
  limit: number,
  signal?: AbortSignal
): Promise<ArtworkResponse> {
  const url =
    `${BASE_URL}/?q=${encodeURIComponent(query)}` +
    `&limit=${limit}&skip=${skip}&has_image=1`;

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error("Unable to load artworks. Please try again.");
  }

  return response.json();
}

export async function getArtworkById(
  id: number,
  signal?: AbortSignal
): Promise<Artwork> {
  const response = await fetch(
    `${BASE_URL}/${id}`,
    { signal }
  );

  if (!response.ok) {
    throw new Error("Unable to load artwork details.");
  }

  const result = await response.json();

  return result.data;
}
