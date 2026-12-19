'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/components/providers/auth-provider';
import { useDatabaseReady } from '@/components/providers/database-provider';
import { profileService } from '@/lib/services/profile.service';
import { AppShell } from '@/components/layout/app-shell';
import { RoutineNotifier } from '@/components/shared/routine-notifier';
import { NotificationPermissionPrompt } from '@/components/shared/notification-permission-prompt';
import { isNativeAppSync } from '@/lib/utils/capacitor-notifications';
import { isStandaloneApp } from '@/lib/utils/sound';

const emptySubscribe = () => () => {};
function useIsMounted() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Dashboard',
  '/attendance': 'Attendance',
  '/routine': 'Class Routine',
  '/planner': 'Daily Routine',
  '/exams': 'Exam Routine & Seat Plan',
  '/fees': 'Fees & Payments',
  '/gpa': 'CGPA Calculator',
  '/results': 'Results & Scholarship',
  '/subjects': 'Subjects & Syllabus',
  '/assignments': 'Assignments',
  '/notes': 'Notes',
  '/analytics': 'Analytics',
  '/lab-projects': 'Lab Projects',
  '/settings': 'Settings',
  '/admin': 'Admin Controls',
};

export function AppClientLayout({
  children,
  hasSessionCookie = false,
}: {
  children: React.ReactNode;
  hasSessionCookie?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, isLoading: authLoading, isGuest, refreshUser } = useAuth();
  const { isReady: dbReady } = useDatabaseReady();
  const [ready, setReady] = useState(false);
  const [sessionCheckDone, setSessionCheckDone] = useState(!hasSessionCookie);
  const sessionRecoveryAttempted = useRef(false);
  const isMounted = useIsMounted();

  const isPublicHome = pathname === '/';
  const canAccess = isAuthenticated || isGuest;
  const isCheckingServerSession = hasSessionCookie && !sessionCheckDone;

  // Recover session if server sees the httpOnly session cookie but client has no cached user / hint cookie yet
  useEffect(() => {
    if (!isMounted || !hasSessionCookie || sessionRecoveryAttempted.current) return;
    if (canAccess || authLoading) {
      if (!authLoading) {
        sessionRecoveryAttempted.current = true;
        // eslint-disable-next-line react-hooks/set-state-in-effect -- sync completion after auth resolves
        setSessionCheckDone(true);
      }
      return;
    }
    sessionRecoveryAttempted.current = true;
    void refreshUser().finally(() => {
      setSessionCheckDone(true);
    });
  }, [isMounted, hasSessionCookie, canAccess, authLoading, refreshUser]);

  // Update document title for authenticated or guest app routes
  useEffect(() => {
    if (canAccess) {
      const pageTitle = ROUTE_TITLES[pathname] || 'Dashboard';
      document.title = `${pageTitle} | DCC CSE`;
    }
  }, [pathname, canAccess]);

  useEffect(() => {
    if (!isMounted || authLoading || isCheckingServerSession) return;

    if (!canAccess) {
      if (!isPublicHome || isNativeAppSync() || isStandaloneApp()) {
        router.replace('/login');
      }
      return;
    }

    // Guests cannot access admin controls
    if (isGuest && pathname === '/admin') {
      router.replace('/');
      return;
    }

    // Wait for database to be ready before accessing it
    if (!dbReady) return;

    profileService.exists().then((exists) => {
      if (!exists && !isGuest) {
        router.replace('/onboarding');
      } else {
        setReady(true);
      }
    });
  }, [router, authLoading, isCheckingServerSession, canAccess, isGuest, isMounted, dbReady, isPublicHome, pathname]);

  // During SSR / hydration, render children directly (page itself handles SEO landing vs loading state via initialHasSession).
  // After mount, keep public homepage visible immediately for unauthenticated web visitors and search crawlers.
  if (
    !isMounted ||
    (isPublicHome &&
      !canAccess &&
      !authLoading &&
      !isCheckingServerSession &&
      !isNativeAppSync() &&
      !isStandaloneApp())
  ) {
    return <>{children}</>;
  }

  if (authLoading || isCheckingServerSession || !dbReady || !ready) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-1.5">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-2 w-2 rounded-full bg-primary/60"
                style={{
                  animation: `appBounce 1.4s ease-in-out ${i * 0.16}s infinite`,
                }}
              />
            ))}
          </div>
          <style>{`
            @keyframes appBounce {
              0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
              40% { transform: scale(1.2); opacity: 1; }
            }
          `}</style>
        </div>
      </div>
    );
  }

  return (
    <AppShell>
      <RoutineNotifier />
      <NotificationPermissionPrompt />
      {children}
    </AppShell>
  );
}
