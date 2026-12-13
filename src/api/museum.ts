const BASE = "https://openaccess-api.clevelandart.org/api/artworks/";

type ApiArtwork = {
  id: number;
  title: string;
  creators: { description: string }[];
  images: { web?: { url: string } } | null;
};

export type Artwork = {
  id: number;
  title: string;
  creator: string | null;
  imageUrl: string | null;
};

export async function searchArtworks(
  query: string,
  skip: number,
  limit: number,
  signal?: AbortSignal
) {
  const url =
    BASE +
    "?q=" + encodeURIComponent(query) +
    "&has_image=1&cc0=1" +
    "&skip=" + skip +
    "&limit=" + limit +
    "&fields=id,title,creators,images";

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error("Could not load artworks");
  }

  const json: {
    info: { total: number };
    data: ApiArtwork[];
  } = await response.json();

  const items: Artwork[] = json.data.map((artwork) => ({
    id: artwork.id,
    title: artwork.title,
    creator: artwork.creators[0]?.description ?? null,
    imageUrl: artwork.images?.web?.url ?? null,
  }));

  return {
    total: json.info.total,
    items,
  };
}

export type ArtworkDetail = Artwork & {
  date: string | null;
  description: string | null;
  medium: string | null;
  location: string | null;
  artworkUrl: string | null;
};

export async function getArtworkDetail(
  id: string,
  signal?: AbortSignal
): Promise<ArtworkDetail> {
  const response = await fetch(BASE + id, { signal });

  if (!response.ok) {
    throw new Error("Could not load artwork");
  }

  const { data } = await response.json();

  return {
    id: data.id,
    title: data.title,
    creator: data.creators?.[0]?.description ?? null,
    imageUrl: data.images?.web?.url ?? null,
    date: data.creation_date ?? null,
    description: data.description || data.tombstone || null,
    medium: data.technique ?? null,
    location: data.current_location ?? null,
    artworkUrl: data.url ?? null,
  };
}
