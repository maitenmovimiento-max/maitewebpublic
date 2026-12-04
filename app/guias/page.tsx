import { permanentRedirect } from "next/navigation";

export default async function OldGuidesPage({ searchParams }: { searchParams: Promise<{ categoria?: string }> }) {
  const { categoria } = await searchParams;
  permanentRedirect(categoria ? `/blog?categoria=${encodeURIComponent(categoria)}` : "/blog");
}
