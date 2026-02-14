export type TinaQueryProps<T = Record<string, any>> = {
  data: T;
  query: string;
  variables: Record<string, string>;
};
