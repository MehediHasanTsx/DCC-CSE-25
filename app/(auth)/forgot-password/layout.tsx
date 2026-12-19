import type { Metadata } from 'next';

const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || 'https://dcc-cse-25.vercel.app').replace(/\/+$/, '');

export const metadata: Metadata = {
  title: 'Reset Password',
  description:
    'Recover access to your DCC CSE 25 Student Academic Dashboard account using email OTP verification to securely reset your password.',
  alternates: {
    canonical: '/forgot-password',
  },
  openGraph: {
    title: 'Reset Password | DCC CSE 25',
    description:
      'Recover access to your DCC CSE 25 Student Academic Dashboard account using email OTP verification.',
    url: `${APP_URL}/forgot-password`,
    siteName: 'DCC CSE 25',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ForgotPasswordLayout({ children }: { children: React.ReactNode }) {
  return children;
}
