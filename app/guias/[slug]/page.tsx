import { permanentRedirect } from "next/navigation";
import { getPublishedGuideRedirect } from "@/lib/guides";

export default async function OldGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const currentSlug = await getPublishedGuideRedirect(slug);
  permanentRedirect(`/blog/${encodeURIComponent(currentSlug ?? slug)}`);
}
