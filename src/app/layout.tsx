import type { Metadata } from 'next';
import { Inter, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { AuthModal } from '@/components/storefront/AuthModal';
import { BagDrawer } from '@/components/storefront/BagDrawer';
import { WhatsAppChatWidget } from '@/components/WhatsAppChatWidget';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://vaylorabd.com'),
  title: {
    default: 'VAYLORA | Luxury Women\'s Fashion, Sarees & Contemporary Pret',
    template: '%s | VAYLORA',
  },
  description:
    'Vaylora Bangladesh Ltd. Bespoke artisanal Sarees, Festive Lawn, Contemporary Pret, and Footwear. 100% Cash on Delivery nationwide with 7-day doorstep exchanges.',
  icons: {
    icon: '/favicon.ico',
  },
  alternates: {
    canonical: 'https://vaylorabd.com',
  },
  authors: [{ name: 'Vaylora Bangladesh Ltd.' }],
  openGraph: {
    type: 'website',
    locale: 'en_BD',
    url: 'https://vaylorabd.com',
    siteName: 'VAYLORA',
    title: 'VAYLORA | Elegance in Every Thread',
    description:
      'Artisanal Jamdani sarees, festive lawn suits, and bespoke handcrafted pret in Bangladesh. Cash on Delivery nationwide with 7-day doorstep exchanges.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1200',
        width: 1200,
        height: 630,
        alt: 'Vaylora Luxury Editorial',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const googleClientId =
    process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ||
    'mock_google_client_id.apps.googleusercontent.com';

  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="min-h-screen bg-paper text-ink-900 font-sans antialiased selection:bg-gold-500 selection:text-white">
        <GoogleOAuthProvider clientId={googleClientId}>
          <AuthProvider>
            <CartProvider>
              {children}
              <AuthModal />
              <BagDrawer />
              <WhatsAppChatWidget />
            </CartProvider>
          </AuthProvider>
        </GoogleOAuthProvider>
      </body>
    </html>
  );
}
