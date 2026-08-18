import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Search, ChevronDown, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const linkStyles = ({ isActive }) =>
    `text-sm font-semibold transition-colors hover:text-sky-600 ${
      isActive ? 'text-sky-600 font-bold' : 'text-gray-800'
    }`;

  return (
    <nav className="relative z-50 mx-0 flex items-center justify-between bg-white px-6 py-4 lg:mx-28 lg:px-16">
      {/* Brand Logo */}
      <NavLink to="/" className="group flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-500 text-white">
          <Search className="h-4 w-4 stroke-[2.5]" />
        </div>
        <div className="flex flex-col leading-none">
          <span className="text-xl font-black tracking-tight text-sky-600">
            ZOOM
          </span>
          <span className="text-[9px] font-semibold uppercase tracking-wider text-sky-500">
            Reinigung
          </span>
        </div>
      </NavLink>

      {/* Desktop Navigation */}
      <div className="hidden items-center gap-8 md:flex">
        <NavLink to="/" className={linkStyles} end>
          Startseite
        </NavLink>

        <div className="group relative flex cursor-pointer items-center gap-1 text-sm font-semibold text-gray-800 hover:text-sky-600">
          <span>Dienstleistungen</span>
          <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
        </div>

        <NavLink to="/uber-uns" className={linkStyles}>
          Über uns
        </NavLink>
        <NavLink to="/blogs" className={linkStyles}>
          Blogs
        </NavLink>
        <NavLink to="/kontakt" className={linkStyles}>
          Kontakt
        </NavLink>
      </div>

      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-gray-800 focus:outline-none md:hidden"
        aria-label="Toggle navigation"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="absolute left-0 top-full z-50 flex w-full flex-col gap-4 border-b border-gray-100 bg-white px-6 py-4 shadow-lg md:hidden">
          <NavLink
            to="/"
            className={linkStyles}
            onClick={() => setIsOpen(false)}
            end
          >
            Startseite
          </NavLink>
          <NavLink
            to="/dienstleistungen"
            className={linkStyles}
            onClick={() => setIsOpen(false)}
          >
            Dienstleistungen
          </NavLink>
          <NavLink
            to="/uber-uns"
            className={linkStyles}
            onClick={() => setIsOpen(false)}
          >
            Über uns
          </NavLink>
          <NavLink
            to="/blogs"
            className={linkStyles}
            onClick={() => setIsOpen(false)}
          >
            Blogs
          </NavLink>
          <NavLink
            to="/kontakt"
            className={linkStyles}
            onClick={() => setIsOpen(false)}
          >
            Kontakt
          </NavLink>
        </div>
      )}
    </nav>
  );
}
