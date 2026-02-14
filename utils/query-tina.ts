import client from "tina/__generated__/databaseClient";
import convertToPlainObject from "./convert-to-plain-object";

const queryTina = async (
  path: string,
): Promise<{
  data: Record<string, any>;
  query: string;
  variables: { relativePath: string };
}> => {
  const [domain] = path.split(".");

  let rawResponse;

  if (domain && client.queries[domain as keyof typeof client.queries]) {
    rawResponse = await client.queries[domain as keyof typeof client.queries]({
      relativePath: "index.md",
    });
  }

  const response = convertToPlainObject(rawResponse);

  if (!response) {
    throw new Error("No response from Tina");
  }

  return {
    data: response.data,
    query: response.query,
    variables: response.variables as { relativePath: string },
  };
};

export default queryTina;
