import { Collection } from "tinacms";
import { seo } from "./shared/seo";
import { buildHeading } from "./shared/heading";

const PortfolioCollection: Collection = {
  name: "portfolio",
  label: "🏞️ Portfolio",
  path: "content/portfolio",
  match: {
    exclude: "posts/**/**",
  },
  fields: [seo, buildHeading({ name: "hero", label: "Hero" })],
  ui: {
    allowedActions: {
      create: false,
      delete: false,
    },
    // BUG tinacms: not working router for portfolio collection
    // router: () => "/portfolio",
  },
};

export default PortfolioCollection;
