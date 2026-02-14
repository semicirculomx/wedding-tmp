export interface Media {
  id: number;
  attributes: {
    name: string;
    alternativeText?: string;
    caption?: string;
    url: string;
    width: number;
    height: number;
  };
}
