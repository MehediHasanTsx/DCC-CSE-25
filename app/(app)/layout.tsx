import { cookies } from 'next/headers';
import { AppClientLayout } from '@/components/layout/app-client-layout';
import { SESSION_COOKIE_NAME } from '@/lib/auth/constants';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const hasSessionCookie = cookieStore.has(SESSION_COOKIE_NAME);

  return (
    <AppClientLayout hasSessionCookie={hasSessionCookie}>
      {children}
    </AppClientLayout>
  );
}
