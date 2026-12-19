import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { DashboardClient } from '@/components/dashboard/dashboard-client';
import { SESSION_COOKIE_NAME } from '@/lib/auth/constants';

const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || 'https://dcc-cse-25.vercel.app').replace(/\/+$/, '');

export const metadata: Metadata = {
  title: {
    absolute: 'DCC CSE 25 – Student Academic Dashboard | Dhaka City College',
  },
  description:
    'Manage your DCC CSE academic life in one place. Track attendance, calculate GPA and CGPA, view exam routines and results, manage fees, and organize your study plans.',
  alternates: {
    canonical: `${APP_URL}/`,
  },
  openGraph: {
    title: 'DCC CSE 25 – Student Academic Dashboard | Dhaka City College',
    description:
      'Manage your DCC CSE academic life in one place. Track attendance, calculate GPA and CGPA, view exam routines and results, manage fees, and organize your study plans.',
    url: `${APP_URL}/`,
    siteName: 'DCC CSE 25',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${APP_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'DCC CSE 25 – Student Academic Dashboard',
      },
    ],
  },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Can I calculate my National University GPA and CGPA?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The dashboard includes GPA and CGPA calculation tools based on the applicable National University grading scale. Enter your relevant academic results to calculate your semester GPA and cumulative CGPA.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I track attendance and class routines?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. The attendance tracker helps you record classes and monitor attendance, while the class routine section helps you review your schedule and organize your academic activities.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does the dashboard support offline use?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Once you have logged in on your device (or when using Guest Mode), your academic records—such as class routines, attendance, exam schedules, CGPA data, and personal notes—are saved locally in browser IndexedDB. You can open and use your saved dashboard even without an active internet connection. Any changes you make will automatically synchronize with cloud storage when you are back online.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I access or log in while offline?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'If you have previously signed in on that device, your session and saved data remain available offline, and you can log straight into your saved offline profile. For initial account creation or the very first sign-in on a new device, an internet connection is needed to download your data, or you can explore offline immediately using Guest Mode.',
      },
    },
    {
      '@type': 'Question',
      name: 'Where can I find DCC CSE notes, assignments, and lab resources?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sign in to access the notes and resources available through the dashboard, including relevant study materials, assignments, and lab project resources.',
      },
    },
  ],
};

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const hasSessionCookie = cookieStore.has(SESSION_COOKIE_NAME);

  return (
    <>
      {!hasSessionCookie && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <DashboardClient initialHasSession={hasSessionCookie} />
    </>
  );
}
