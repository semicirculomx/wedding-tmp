import mailchimp from "../../lib/mailchimp";

export async function POST(request: Request) {
  const data = await request.json();
  const email = data.email;

  if (!email) {
    return new Response(
      JSON.stringify({
        message: "Faltan campos requeridos",
      }),
      { status: 400 },
    );
  }

  const result = await mailchimp.addSubscriber(email as string);

  if (result.response.status < 300) {
    return new Response(
      JSON.stringify({
        message: "Ok",
      }),
      { status: 200 },
    );
  }

  return new Response(
    JSON.stringify({
      message: result.data.message || "Error desconocido",
    }),
    { status: result.response.status || 500 },
  );
}
