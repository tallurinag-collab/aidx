import { useEffect, useState } from 'react';

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!signInOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSignInOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [signInOpen]);

  return (
    <header className="site-header" id="top">
      <div className="container nav-wrap">
        <a className="brand" href="#top" aria-label="AIDX home" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span>AIDX</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={`primary-nav${menuOpen ? ' is-open' : ''}`} id="primary-navigation" aria-label="Main navigation">
          <a href="#platform" onClick={closeMenu}>Platform</a>
          <a href="#approach" onClick={closeMenu}>Our approach</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <button className="nav-signin" type="button" onClick={() => { closeMenu(); setSignInOpen(true); }}>Sign in</button>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <span aria-hidden="true">&#8599;</span></a>
        </nav>
      </div>
      {signInOpen && (
        <div className="signin-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSignInOpen(false); }}>
          <section className="signin-dialog" role="dialog" aria-modal="true" aria-labelledby="signin-title">
            <button className="signin-close" type="button" aria-label="Close sign in" onClick={() => setSignInOpen(false)}>&times;</button>
            <p className="eyebrow">Welcome back</p>
            <h2 id="signin-title">Sign in to AIDX</h2>
            <form onSubmit={(event) => event.preventDefault()}>
              <label htmlFor="signin-username">Username</label>
              <input id="signin-username" name="username" autoComplete="username" required />
              <label htmlFor="signin-password">Password</label>
              <input id="signin-password" name="password" type="password" autoComplete="current-password" required />
              <button className="button button-primary signin-submit" type="submit">Sign in</button>
            </form>
          </section>
        </div>
      )}
    </header>
  );
}
