export interface Artwork {
  id: number;
  title: string;
  creation_date: string | null;
  creators?: {
    description?: string;
  }[];
  images?: {
    web?: {
      url: string;
    };
    print?: {
      url: string;
    };
  } | null;
  description: string | null;
  type: string | null;
  culture?: string[];
  url: string;
}

export interface ArtworkResponse {
  data: Artwork[];
  info: {
    total: number;
  };
}