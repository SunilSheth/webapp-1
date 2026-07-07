import { notFound } from "next/navigation";
import DesignStudio from "@/components/DesignStudio";
import { fetchProduct } from "@/lib/api";

export default async function DesignProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await fetchProduct(id, { cache: "no-store" });

  if (!product) notFound();

  return <DesignStudio initialProduct={product} />;
}
