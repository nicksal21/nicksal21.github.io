import '@fontsource-variable/archivo/wdth.css';
import './globals.css';
import SiteHeader from './components/SiteHeader';
import site from '@/data/site.json';

export const metadata = {
  metadataBase: new URL('https://nicksal21.github.io'),
  title: {
    default: 'Nicholas Salazar, AI engineer and data analyst',
    template: '%s | Nicholas Salazar',
  },
  description: 'AI engineering, data analysis and visualization projects by Nicholas Salazar.',
};

// Applies a saved light/dark choice before the page paints, so it never flashes.
const themeScript = `try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader name={site.name} />
        <main id="main">{children}</main>
        <footer className="site-footer wrap">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <ul>
            <li><a href={site.contact.github}>GitHub</a></li>
            <li><a href={site.contact.linkedin}>LinkedIn</a></li>
            <li><a href={`mailto:${site.contact.email}`}>Email</a></li>
          </ul>
        </footer>
      </body>
    </html>
  );
}
