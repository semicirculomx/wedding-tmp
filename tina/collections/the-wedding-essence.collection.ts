import { Collection } from "tinacms";
import { faq } from "./shared/faq";
import { fullImageHero } from "./shared/full-image-hero";
import { buildServiceDescription } from "./shared/service-description";
import { buildOpinions } from "./shared/opinions";
import { seo } from "./shared/seo";
import { whySectionField } from "./shared/why";

const TheWeddingEssenceCollection: Collection = {
  name: "the_wedding_essence",
  label: "The wedding essence",
  path: "content/the-wedding-essence",
  fields: [
    seo,
    fullImageHero,
    buildServiceDescription(),
    whySectionField,
    buildOpinions(),
    faq,
  ],
  ui: {
    allowedActions: {
      create: false,
      delete: false,
    },
    router: () => "/the-wedding-essence",
  },
};

export default TheWeddingEssenceCollection;
