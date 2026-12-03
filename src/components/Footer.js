// src/components/Footer.js
import React from 'react';
import { c } from '../theme';

function Footer() {
  return (
    <footer className="text-center text-xs py-10" style={{ color: c.sub }}>
      © {new Date().getFullYear()} Ryota Yagi
    </footer>
  );
}

export default Footer;
