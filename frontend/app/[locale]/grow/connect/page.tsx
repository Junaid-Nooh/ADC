import { redirect } from 'next/navigation';

/**
 * The Connect & Grow hub was merged into the Grow section landing (`/grow`) to
 * remove the near-duplicate overview. This route now redirects there; the
 * Connect leaves (`/grow/connect/matchmaking`, …) remain on their own routes.
 */
export default async function ConnectHubRedirect({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  redirect(`/${locale}/grow`);
}
