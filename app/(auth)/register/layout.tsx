import type { Metadata } from 'next';

const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || 'https://dcc-cse-25.vercel.app').replace(/\/+$/, '');

export const metadata: Metadata = {
  title: 'Create Account',
  description:
    'Register for a free DCC CSE 25 Student Academic Dashboard account to track class attendance, calculate National University GPA and CGPA, view exam routines, and sync your data across devices.',
  alternates: {
    canonical: '/register',
  },
  openGraph: {
    title: 'Create Account | DCC CSE 25',
    description:
      'Register for a free DCC CSE 25 Student Academic Dashboard account to track attendance, calculate NU GPA/CGPA, and organize your semester.',
    url: `${APP_URL}/register`,
    siteName: 'DCC CSE 25',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Create Account | DCC CSE 25',
    description:
      'Register for a free DCC CSE 25 Student Academic Dashboard account to track attendance, calculate NU GPA/CGPA, and organize your semester.',
    images: [`${APP_URL}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
