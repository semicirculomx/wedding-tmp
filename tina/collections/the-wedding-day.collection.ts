import { Collection } from "tinacms";
import { faq } from "./shared/faq";
import { fullImageHero } from "./shared/full-image-hero";
import { buildServiceDescription } from "./shared/service-description";
import { buildOpinions } from "./shared/opinions";
import { seo } from "./shared/seo";
import { whySectionField } from "./shared/why";

const TheWeddingDayCollection: Collection = {
  name: "the_wedding_day",
  label: "The wedding day",
  path: "content/the-wedding-day",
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
    router: () => "/the-wedding-day",
  },
};

export default TheWeddingDayCollection;
