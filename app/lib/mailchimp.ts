import mailchimpSdk from "@mailchimp/mailchimp_marketing";

mailchimpSdk.setConfig({
  apiKey: process.env.MAILCHIMP_API_KEY,
  server: process.env.MAILCHIMP_SERVER_PREFIX,
});

const addSubscriber = async (
  email: string,
): Promise<{
  data: { message: string };
  response: { ok: boolean; status: number };
}> => {
  try {
    await mailchimpSdk.lists.addListMember(
      process.env.MAILCHIMP_LIST_ID ?? "",
      {
        email_address: email,
        status: "subscribed",
      },
    );

    return {
      data: { message: "Ok" },
      response: { ok: true, status: 201 },
    };
  } catch (error) {
    const response = error as unknown as {
      status: string;
      response: {
        body: mailchimpSdk.ErrorResponse;
      };
    };

    return {
      data: {
        message:
          response.response.body.title ||
          response.response.body.detail ||
          "Error desconocido",
      },
      response: { ok: false, status: response.response.body.status },
    };
  }
};

const mailchimp = {
  addSubscriber,
};

export default mailchimp;
