"use client";
import React, { useState } from "react";
import Link from "next/link";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="h-20 bg-black flex justify-between items-center px-6">
      {/* Left side: Logo */}
      <div className="flex items-center gap-2">
        <img src="/logo.png" alt="Logo" className="h-12 w-auto" />
        <span className="text-blue-500 text-xl font-bold">URL</span>
        <span className="text-white text-xl font-bold">Kaato</span>
      </div>

      {/* Hamburger button (mobile only) */}
      <button
        className="md:hidden text-yellow-500 focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        {/* Simple 3-line icon */}
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d={
              isOpen
                ? "M6 18L18 6M6 6l12 12" // X icon when open
                : "M4 6h16M4 12h16M4 18h16" // Hamburger when closed
            }
          />
        </svg>
      </button>

      {/* Desktop menu */}
      <ul className="hidden md:flex gap-4">
        <li>
          <Link
            href="/"
            className="bg-yellow-600 hover:bg-yellow-500 text-black font-semibold px-4 py-2 rounded-lg shadow-md transition"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            href="/login"
            className="bg-yellow-600 hover:bg-yellow-500 text-black font-semibold px-4 py-2 rounded-lg shadow-md transition"
          >
            Login
          </Link>
        </li>
        <li>
          <Link
            href="/contact"
            className="bg-yellow-600 hover:bg-yellow-500 text-black font-semibold px-4 py-2 rounded-lg shadow-md transition"
          >
            Contact
          </Link>
        </li>
      </ul>

      {/* Mobile dropdown menu */}
      {isOpen && (
        <ul className="absolute top-20 right-6 bg-black border border-yellow-600 rounded-lg shadow-lg flex flex-col gap-2 p-4 md:hidden">
          <li>
            <Link
              href="/"
              className="bg-yellow-600 hover:bg-yellow-500 text-black font-semibold px-4 py-2 rounded-lg transition block"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/login"
              className="bg-yellow-600 hover:bg-yellow-500 text-black font-semibold px-4 py-2 rounded-lg transition block"
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className="bg-yellow-600 hover:bg-yellow-500 text-black font-semibold px-4 py-2 rounded-lg transition block"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
