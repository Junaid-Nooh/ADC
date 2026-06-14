import { redirect } from 'next/navigation';

/**
 * "Grow your business" is a nav parent; its landing content is the merged
 * Connect & Grow hub at `/grow/connect`. This route redirects there.
 */
export default async function GrowRedirect({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  redirect(`/${locale}/grow/connect`);
}
