// src/components/Header.js
// 上部に固定する細いナビゲーションバー
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { c } from '../theme';

// HashRouterではURLの#をルーティングに使うので、セクションへの移動はidでスクロールする
const sections = [
  { id: 'about', label: 'About' },
  { id: 'publications', label: 'Publications' },
  { id: 'experience', label: 'Experience' },
  { id: 'awards', label: 'Awards' },
];

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const goTo = (id) => {
    setOpen(false);
    const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    if (location.pathname !== '/') {
      // Galleryにいるときはトップに戻ってからスクロールする
      navigate('/');
      setTimeout(scroll, 100);
    } else {
      scroll();
    }
  };

  const itemClass = 'px-3 py-1 text-sm transition-colors hover:opacity-100 opacity-80';

  return (
    <header
      className="fixed top-0 inset-x-0 z-30 backdrop-blur"
      style={{ backgroundColor: 'rgba(46,52,64,0.85)', borderBottom: `1px solid ${c.line}` }}
    >
      <div className="max-w-3xl mx-auto flex items-center justify-between px-5 h-12">
        <button onClick={() => goTo('top')} className="font-semibold" style={{ color: c.text }}>
          Ryota Yagi
        </button>

        <nav className="hidden md:flex items-center">
          {sections.map((s) => (
            <button key={s.id} onClick={() => goTo(s.id)} className={itemClass} style={{ color: c.text }}>
              {s.label}
            </button>
          ))}
          <Link to="/gallery" className={itemClass} style={{ color: c.text }}>
            Gallery
          </Link>
        </nav>

        <button className="md:hidden" onClick={() => setOpen(!open)} style={{ color: c.text }} aria-label="Menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="md:hidden flex flex-col px-5 pb-3">
          {sections.map((s) => (
            <button key={s.id} onClick={() => goTo(s.id)} className={`${itemClass} text-left`} style={{ color: c.text }}>
              {s.label}
            </button>
          ))}
          <Link to="/gallery" onClick={() => setOpen(false)} className={itemClass} style={{ color: c.text }}>
            Gallery
          </Link>
        </nav>
      )}
    </header>
  );
}

export default Header;
