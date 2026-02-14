import { Collection } from "tinacms";
import { faq } from "./shared/faq";
import { fullImageHero } from "./shared/full-image-hero";
import { buildServiceDescription } from "./shared/service-description";
import { buildOpinions } from "./shared/opinions";
import { seo } from "./shared/seo";
import { whySectionField } from "./shared/why";

const TheTotalExperienceCollection: Collection = {
  name: "the_total_experience",
  label: "The total experience",
  path: "content/the-total-experience",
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
    router: () => "/the-total-experience",
  },
};

export default TheTotalExperienceCollection;
