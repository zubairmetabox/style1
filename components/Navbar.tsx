import Link from 'next/link';

const LOGO_URL =
  'https://www.metabox.mu/wp-content/uploads/2025/08/MBX-LOGO-08-01-74911e.svg';

export function Navbar() {
  return (
    <header className="site-header">
      <nav className="site-nav container">
        <Link href="/" className="brand" aria-label="MetaBox home">
          <img src={LOGO_URL} alt="MetaBox.mu" width={150} height={42} className="brand-logo" />
        </Link>

        <div className="nav-links">
          <a href="#who">Who We Are</a>
          <a href="#services">What We Do</a>
          <a href="#zoho">Zoho</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="https://www.metabox.mu/lets-talk/" className="btn btn-primary nav-cta">
          Book Demo
        </a>
      </nav>
    </header>
  );
}
