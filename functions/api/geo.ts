interface GeoRequest extends Request {
  cf?: {
    country?: string;
  };
}

export const onRequestGet: PagesFunction = async ({ request }) => {
  const country = (request as GeoRequest).cf?.country ?? null;
  return new Response(JSON.stringify({ country }), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
};
