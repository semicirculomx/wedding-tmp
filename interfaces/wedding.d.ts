import type { Media } from "./media";

export interface Wedding {
  id: number;
  attributes: {
    title: string;
    slug: string;
    couple: string;
    photographer: string;
    date: string;
    mainPicture: { data: Media };
    pictures: { data: Media[] };
    cross: { data: Wedding[] };
  };
}
