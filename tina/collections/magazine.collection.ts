import { Collection } from "tinacms";
import { fullImageHero } from "./shared/full-image-hero";
import { seo } from "./shared/seo";

const MagazineCollection: Collection = {
  name: "magazine",
  label: "✍🏻 Magazine",
  path: "content/magazine",
  match: {
    exclude: "(posts|authors)/**/**",
  },
  fields: [seo, fullImageHero],
  ui: {
    allowedActions: {
      create: false,
      delete: false,
    },
    router: () => "/magazine",
  },
};

export default MagazineCollection;
