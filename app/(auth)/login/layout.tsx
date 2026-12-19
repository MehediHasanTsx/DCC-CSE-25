import type { Metadata } from 'next';

const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || 'https://dcc-cse-25.vercel.app').replace(/\/+$/, '');

export const metadata: Metadata = {
  title: 'Login',
  description:
    'Sign in to your DCC CSE 25 Student Academic Dashboard account to access your class routine, attendance tracker, NU CGPA calculator, exam schedules, notes, and synced academic records.',
  alternates: {
    canonical: '/login',
  },
  openGraph: {
    title: 'Login | DCC CSE 25',
    description:
      'Sign in to your DCC CSE 25 Student Academic Dashboard account to access your class routine, attendance tracker, NU CGPA calculator, and study tools.',
    url: `${APP_URL}/login`,
    siteName: 'DCC CSE 25',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Login | DCC CSE 25',
    description:
      'Sign in to your DCC CSE 25 Student Academic Dashboard account to access your class routine, attendance tracker, NU CGPA calculator, and study tools.',
    images: [`${APP_URL}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
