import type { Metadata } from "next";
import Link from "next/link";
import ThemeControl from "@/components/theme-control";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: `${site.name} — Software Engineer`, template: `%s — ${site.name}` },
  description: site.introduction,
  robots: { index: false, follow: false },
  openGraph: { title: `${site.name} — Software Engineer`, description: site.introduction, type: "website" },
};

const themeScript = `try{var t=localStorage.getItem('portfolio-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch{}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <header className="site-header page-container">
          <Link className="brand" href="/" aria-label={`${site.name} — Home`}>
            <span className="brand-mark" aria-hidden="true">tl.</span>
            <span>Terasit Leong Zhu Yau</span>
          </Link>
          <nav className="flex flex-wrap items-center gap-3 sm:gap-5" aria-label="Main navigation">
            <Link className="nav-link" href="/#experience">Experience</Link>
            <Link className="nav-link" href="/#work">Projects</Link>
            <Link className="nav-link" href="/#contact">Contact</Link>
            <ThemeControl />
          </nav>
        </header>
        <main id="main" tabIndex={-1}>{children}</main>
        <footer className="page-container site-footer">
          <span>{site.name}</span>
        </footer>
      </body>
    </html>
  );
}
