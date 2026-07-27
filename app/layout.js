import './globals.css';
import Header from './components/Header';
import Footer from './components/Footer';
import { AppDataProvider } from './hooks/AppDataContext.jsx';

export const metadata = {
  title: 'Église de DIEU de la Grâce par la Foi en Christ',
  description: "Site officiel de l'Église de DIEU de la Grâce par la Foi en Christ — Culte, enseignement, communauté, événements, dons et quiz bibliques.",
  keywords: ['église', 'grâce', 'foi', 'Christ', 'Bobin', 'Fortin', 'culte', 'Bible'],
  authors: [{ name: 'Église de la Grâce' }],
  openGraph: {
    title: 'Église de DIEU de la Grâce par la Foi en Christ',
    description: "Découvrez notre église, nos événements, nos vidéos et notre communauté.",
    type: 'website'
  }
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#b8860b'
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <AppDataProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </AppDataProvider>
      </body>
    </html>
  );
}
