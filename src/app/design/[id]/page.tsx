import { notFound } from "next/navigation";
import DesignStudio from "@/components/DesignStudio";
import { getProductById } from "@/lib/products";

export default async function DesignProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) notFound();

  return <DesignStudio initialProduct={product} />;
}
