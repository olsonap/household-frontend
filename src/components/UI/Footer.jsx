// src/components/UI/Footer.jsx
import React from 'react';

function Footer() {
  return (
    <footer className="footer p-4 bg-base-200 text-base-content shadow-inner mt-auto">
      <div className="items-center grid-flow-col">
        <p>© {new Date().getFullYear()} Pi Family Assistant. All rights reserved.</p>
      </div>
      <div className="grid-flow-col gap-4 md:place-self-end md:justify-self-end">
        <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="link link-hover">
          GitHub
        </a>
        <a href="https://example.com" target="_blank" rel="noopener noreferrer" className="link link-hover">
          Help
        </a>
      </div>
    </footer>
  );
}

export default Footer;

