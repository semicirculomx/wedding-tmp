import Hero from "@components/error/hero";
import Footer from "@components/footer/footer";
import Header from "@components/header/header";
import convertToPlainObject from "@utils/convert-to-plain-object";
import { client } from "tina/__generated__/databaseClient";

export default async function NotFoundPage() {
  const [notFoundRaw, footerRaw] = await Promise.all([
    client.queries.not_found({
      relativePath: "index.md",
    }),
    client.queries.footer({
      relativePath: "footer.md",
    }),
  ]);

  const notFoundProps = convertToPlainObject(notFoundRaw);
  const footerProps = convertToPlainObject(footerRaw);

  return (
    <main>
      <Header />
      <Hero {...notFoundProps} />
      <Footer {...footerProps} />
    </main>
  );
}
