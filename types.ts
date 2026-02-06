
export interface Photo {
  id: string;
  url: string;
  title: string;
  category: string;
  date: string;
  description?: string;
}

export interface Album {
  id: string;
  title: string;
  coverUrl: string;
  date: string;
  description: string;
  photos: Photo[];
}
