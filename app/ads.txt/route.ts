const DEFAULT_PUBLISHER_ID = "pub-4666653216469778";

export const dynamic = "force-dynamic";

export function GET() {
  const configuredPublisherId = process.env.ADSENSE_PUBLISHER_ID;
  const publisherId =
    configuredPublisherId && /^pub-\d{16}$/.test(configuredPublisherId)
      ? configuredPublisherId
      : DEFAULT_PUBLISHER_ID;

  return new Response(
    "google.com, " + publisherId + ", DIRECT, f08c47fec0942fa0\n",
    {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=300",
      },
    }
  );
}
