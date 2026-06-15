export type Item = {
  id: string;
  photo: string | null;
  price: number;
  size: string;
  description: string;
  sold: boolean;
  created: string;
};

type AirtableAttachment = {
  url: string;
  thumbnails?: { large?: { url: string } };
};

type AirtableRecord = {
  id: string;
  fields: {
    Photo?: AirtableAttachment[];
    Price?: number;
    Size?: string;
    Description?: string;
    Sold?: boolean;
    Created?: string;
  };
};

export async function getItems(): Promise<Item[]> {
  const apiKey = process.env.AIRTABLE_API_KEY;
  const baseId = process.env.AIRTABLE_BASE_ID;

  if (!apiKey || !baseId) {
    console.error("Missing AIRTABLE_API_KEY or AIRTABLE_BASE_ID");
    return [];
  }

  const res = await fetch(
    `https://api.airtable.com/v0/${baseId}/Items?sort%5B0%5D%5Bfield%5D=Created&sort%5B0%5D%5Bdirection%5D=desc`,
    {
      headers: { Authorization: `Bearer ${apiKey}` },
      next: { revalidate: 60 },
    }
  );

  if (!res.ok) {
    console.error("Airtable fetch failed:", res.status, await res.text());
    return [];
  }

  const data = await res.json();

  return (data.records as AirtableRecord[]).map((record) => ({
    id: record.id,
    photo: record.fields.Photo?.[0]?.url ?? null,
    price: record.fields.Price ?? 0,
    size: record.fields.Size ?? "",
    description: record.fields.Description ?? "",
    sold: record.fields.Sold ?? false,
    created: record.fields.Created ?? "",
  }));
}
