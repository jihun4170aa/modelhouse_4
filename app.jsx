const { useState, useEffect, useRef } = React;
const { MENU, Home, Footer, AboutPage, ComplexPage, UnitPage, SalesPage } = window;

const PAGE_COMP = { home: Home, about: AboutPage, complex: ComplexPage, unit: UnitPage, sales: SalesPage };

/* ============================================================
   HEADER + MEGA MENU (2-depth)
   ============================================================ */
function NavBar({ solid, active, onNav }) {
  const [mega, setMega] = useState(false);
  const showSolid = solid || mega;
  return (
    <div className={'navwrap ' + (showSolid ? 'solid' : 'over')}
      onMouseEnter={() => setMega(true)} onMouseLeave={() => setMega(false)}>
      <header className="hdr">
        <div className="hdr-inner">
          <a className="hdr-logo" onClick={() => onNav('home')}>
            <img src="assets/logo-jpdc.png" alt="제주특별자치도개발공사" />
          </a>
          <nav className="gnb">
            {MENU.map((m) => (
              <a key={m.id} className={active === m.id ? 'active' : ''} onClick={() => onNav(m.id)}>{m.label}</a>
            ))}
          </nav>
          <a className="tel" href="tel:1588-0000">1588-0000</a>
        </div>
      </header>
      {mega && (
        <div className="mega">
          <div className="mega-inner">
            <div className="mega-cols">
              {MENU.map((m) => (
                <div className="mega-col" key={m.id}>
                  <h5>{m.label}</h5>
                  {m.subs.map((s) => (
                    <a key={s.id} onClick={() => { onNav(m.id, s.id); setMega(false); }}>
                      <span className="sub-arrow">{s.label}</span>
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   QUICK RAIL
   ============================================================ */
function QuickRail({ active, onNav }) {
  const items = [
    { id: 'home', icon: 'fas fa-home', label: 'HOME' },
    ...MENU.map((m) => ({ id: m.id, icon: { about: 'fas fa-info-circle', complex: 'fas fa-city', unit: 'fas fa-th-large', sales: 'fas fa-file-signature' }[m.id], label: m.label.slice(0, 2) })),
  ];
  return (
    <div className="quick">
      {items.map((it) => (
        <a key={it.id} className={active === it.id ? 'on' : ''} onClick={() => onNav(it.id)}><i className={it.icon}></i><span>{it.label}</span></a>
      ))}
    </div>
  );
}

function Footer_unused() { return null; }

/* ============================================================
   ROUTER
   ============================================================ */
const PAGE_IDS = ['home', ...MENU.map((m) => m.id)];
function parseHash() {
  const raw = (window.location.hash || '').replace('#', '');
  const [page, sub] = raw.split('/');
  return { page: PAGE_IDS.includes(page) ? page : 'home', sub: sub || null };
}

function App() {
  const [route, setRoute] = useState(parseHash());
  const [solid, setSolid] = useState(parseHash().page !== 'home');
  const pending = useRef(null);

  // react to hash changes
  useEffect(() => {
    const onHash = () => {
      const r = parseHash();
      pending.current = r.sub;
      setRoute(r);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // after each route render: scroll to sub-anchor or top
  useEffect(() => {
    const target = pending.current;
    pending.current = null;
    const toAnchor = () => {
      const el = document.getElementById(target);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 76, behavior: 'auto' });
    };
    requestAnimationFrame(() => {
      if (target) {
        toAnchor();
        [120, 350, 700, 1100].forEach((t) => setTimeout(toAnchor, t));
        return;
      }
      window.scrollTo(0, 0);
    });
  }, [route]);

  // detail pages: header is always solid. Home: fullPage.js drives `solid` via onSolid.
  useEffect(() => {
    if (route.page !== 'home') setSolid(true);
    else setSolid(false);
  }, [route.page]);

  const nav = (page, sub) => {
    const same = page === route.page;
    pending.current = sub || null;
    if (same) {
      // same page: scroll without hashchange
      const r = { page, sub: sub || null };
      setRoute(r);
      window.history.replaceState(null, '', '#' + page + (sub ? '/' + sub : ''));
      return;
    }
    window.location.hash = page + (sub ? '/' + sub : '');
  };

  const Page = PAGE_COMP[route.page] || Home;
  const isHome = route.page === 'home';
  return (
    <React.Fragment>
      <NavBar solid={solid} active={route.page} onNav={nav} />
      {!isHome && <QuickRail active={route.page} onNav={nav} />}
      {isHome ? (
        <Home onNav={nav} onSolid={setSolid} />
      ) : (
        <main className="kit-scroll">
          <Page />
          <Footer onNav={nav} />
        </main>
      )}
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
