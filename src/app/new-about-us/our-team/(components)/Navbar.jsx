"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full border-b border-gray-200 bg-white sticky top-0 z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        
        <div className="flex items-center gap-2">
          <Image
            src="/new-assets/IDfylogo1.png" 
            alt="IDfy Logo"
            width={50}
            height={50}
            priority
            style={{ height: "auto" }} 
          />
        </div>

       
        <ul className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-700">
          {["Industries", "Usecases", "Platforms", "Resources", "About Us"].map((item) => (
            <li key={item} className="flex cursor-pointer items-center gap-1 hover:text-black">
              {item} <ChevronDown size={16} />
            </li>
          ))}
        </ul>

     
        <div className="hidden lg:flex items-center gap-4">
          <Link href="/login" className="rounded-full border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100">
            Login
          </Link>
          <Link href="/book-demo" className="rounded-full bg-red-600 px-6 py-2 text-sm font-semibold text-white hover:bg-red-700">
            Book a Demo
          </Link>
        </div>

 
        <button className="lg:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>


      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-6 flex flex-col gap-6 shadow-lg">
          <ul className="flex flex-col gap-4 text-lg font-medium text-gray-700">
            <li>Industries</li>
            <li>Usecases</li>
            <li>Platforms</li>
            <li>Resources</li>
            <li>About Us</li>
          </ul>
          <div className="flex flex-col gap-3">
            <Link href="/login" className="w-full text-center rounded-full border border-gray-300 py-3">Login</Link>
            <Link href="/book-demo" className="w-full text-center rounded-full bg-red-600 py-3 text-white font-semibold">Book a Demo</Link>
          </div>
        </div>
      )}
    </header>
  );
}