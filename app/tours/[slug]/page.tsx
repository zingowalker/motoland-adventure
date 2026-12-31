import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { tours, getTourBySlug } from "../../data/tours";
import TourDetail from "../../components/tours/TourDetail";

type PageProps = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return tours.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const tour = getTourBySlug(params.slug);
  if (!tour) notFound();

  return {
    ...tour.seo,
    ...(tour.status === "draft" ? { robots: { index: false, follow: true } } : {}),
  };
}

export default function TourPage({ params }: PageProps) {
  const tour = getTourBySlug(params.slug);
  if (!tour) notFound();
  return <TourDetail tour={tour} />;
}
