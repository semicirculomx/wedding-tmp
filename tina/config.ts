import { Collection, defineConfig, LocalAuthProvider } from "tinacms";
import {
  TinaUserCollection,
  UsernamePasswordAuthJSProvider,
} from "tinacms-authjs/dist/tinacms";
import ContactCollection from "./collections/contact.collection";
import FooterCollection from "./collections/footer.collection";
import FirmCollection from "./collections/firm.collection";
import HomeCollection from "./collections/home.collection";
import LegalPageCollection from "./collections/legal-page.collection";
import MagazineAuthorCollection from "./collections/magazine-author.collection";
import MagazinePostCollection from "./collections/magazine-post.collection";
import MagazineCollection from "./collections/magazine.collection";
import NotFoundCollection from "./collections/not-found.collection";
import PortfolioPostCollection from "./collections/portfolio-post.collection";
import PortfolioCollection from "./collections/portfolio.collection";
import TheTotalExperienceCollection from "./collections/the-total-experience.collection";
import TheWeddingDayCollection from "./collections/the-wedding-day.collection";
import TheWeddingEssenceCollection from "./collections/the-wedding-essence.collection";
import TrainingCollection from "./collections/training.collection";
import WeddingCoachingCollection from "./collections/wedding-coaching.collection";
import WeddingMentoringCollection from "./collections/wedding-mentoring.collection";

const isLocal = process.env.TINA_PUBLIC_IS_LOCAL === "true";

const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

export default defineConfig({
  contentApiUrlOverride: "/api/tina/gql",
  authProvider: isLocal
    ? new LocalAuthProvider()
    : new UsernamePasswordAuthJSProvider(),
  branch,
  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    loadCustomStore: async () => {
      const pack = await import("next-tinacms-cloudinary");
      return pack.TinaCloudCloudinaryMediaStore;
    },
  },
  schema: {
    collections: [
      TinaUserCollection as Collection,
      FirmCollection,
      FooterCollection,
      ContactCollection,
      NotFoundCollection,
      HomeCollection,
      TrainingCollection,
      TheTotalExperienceCollection,
      TheWeddingDayCollection,
      TheWeddingEssenceCollection,
      WeddingCoachingCollection,
      WeddingMentoringCollection,
      MagazineCollection,
      MagazinePostCollection,
      MagazineAuthorCollection,
      PortfolioCollection,
      PortfolioPostCollection,
      LegalPageCollection,
    ],
  },
});
