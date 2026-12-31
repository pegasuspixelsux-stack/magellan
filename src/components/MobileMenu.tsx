'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '/', label: 'Inicio' },
  { href: '/properties', label: 'Propiedades' },
  { href: '/contacto#vision', label: 'Quiénes somos' },
  { href: '/contacto#contact', label: 'Contacto' },
];

/** Burger menu for phones; place it inside the fixed site header. */
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? 'Cerrar menú' : 'Abrir menú'} className="flex w-10 h-10 items-center justify-center">
        {open ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
      </button>
      {open && (
        <nav className="absolute left-0 right-0 top-16 bg-white text-[#1D1D1F] border-b border-[#000000]/10 shadow-lg px-6 py-2">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="block py-3 text-base">
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
