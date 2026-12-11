import { Artwork, ArtworkResponse } from "../types/artwork";

const BASE_URL =
  "https://openaccess-api.clevelandart.org/api/artworks";

export const PAGE_SIZE = 20;

export async function searchArtworks(
  query: string,
  page: number = 1,
  signal?: AbortSignal
): Promise<ArtworkResponse> {
  const skip = (page - 1) * PAGE_SIZE;

  const url =
    `${BASE_URL}/?q=${encodeURIComponent(query)}` +
    `&limit=${PAGE_SIZE}&skip=${skip}&has_image=1`;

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