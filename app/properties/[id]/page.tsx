import { notFound } from "next/navigation";
import { properties, formatPrice } from "@/lib/data";
import PropertyDetailClient from "@/components/property/PropertyDetailClient";

interface Props {
  params: { id: string };
}

export function generateStaticParams() {
  return properties.map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }: Props) {
  const property = properties.find((p) => p.id === params.id);
  if (!property) return {};
  return {
    title: `${property.title} | A W Hunter`,
    description: property.aiSummary.slice(0, 155),
  };
}

export default function PropertyPage({ params }: Props) {
  const property = properties.find((p) => p.id === params.id);
  if (!property) notFound();

  const similar = properties
    .filter((p) => p.id !== property.id && p.community === property.community)
    .slice(0, 4);

  return <PropertyDetailClient property={property} similarProperties={similar} />;
}
