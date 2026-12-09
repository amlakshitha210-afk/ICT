import LessonClient from "./LessonClient";
import { LESSONS } from "@/lib/content";

// Pre-render every lesson for the static (GitHub Pages) export.
export function generateStaticParams() {
  return LESSONS.map((l) => ({ id: l.id }));
}

export const dynamicParams = false;

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <LessonClient id={id} />;
}
