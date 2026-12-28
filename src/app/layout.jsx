import { Outfit } from 'next/font/google';
import '../styles/tokens.css';
import '../styles/app.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata = {
  title: 'The mittyby Astrikcoders | Plants & Beautiful Pots',
  description:
    'Shop handcrafted ceramic planters, 3-piece balcony sets, garden pots, metal stands, and nursery combos at The mittyby Astrikcoders.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={outfit.className}>{children}</body>
    </html>
  );
}
