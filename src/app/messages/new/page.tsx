import { redirect } from "next/navigation";

export default async function NewMessagePage({
  searchParams
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const params = await searchParams;
  const product = params.product ? `?product=${encodeURIComponent(params.product)}` : "";

  redirect(`/messages${product}`);
}
