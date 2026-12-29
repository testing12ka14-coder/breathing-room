// Invisible BreadcrumbList structured data (Home > current page).
// Deliberately renders no visible navigation, so page design is unchanged.
export default function BreadcrumbSchema({
  name,
  path,
}: {
  name: string;
  path: string;
}) {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app"
  ).replace(/\/$/, "");

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name,
        item: `${siteUrl}${path}`,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
