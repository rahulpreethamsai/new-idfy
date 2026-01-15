"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export default function Navbar() {
  return (
    <header className="w-full min-w-xl border-b border-gray-200">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-10 px-6 py-4 sticky z-20">
        
        <div className="flex items-center gap-2">
          <Image
            src="/new-assets/IDfylogo1.png" 
            alt="IDfy Logo"
            width={50}
            height={50}
            priority
          />
        </div>

    
        <ul className="flex items-center gap-8 text-sm font-medium text-gray-700">
          <li className="flex cursor-pointer items-center gap-1 hover:text-black">
            Industries <ChevronDown size={16} />
          </li>
          <li className="flex cursor-pointer items-center gap-1 hover:text-black">
            Usecases <ChevronDown size={16} />
          </li>
          <li className="flex cursor-pointer items-center gap-1 hover:text-black">
            Platforms <ChevronDown size={16} />
          </li>
          <li className="flex cursor-pointer items-center gap-1 hover:text-black">
            Resources <ChevronDown size={16} />
          </li>
          <li className="flex cursor-pointer items-center gap-1 hover:text-black">
            About Us <ChevronDown size={16} />
          </li>
        </ul>


        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="rounded-full border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
          >
            Login
          </Link>

          <Link
            href="/book-demo"
            className="rounded-full bg-red-600 px-6 py-2 text-sm font-semibold text-white hover:bg-red-700"
          >
            Book a Demo
          </Link>
        </div>
      </nav>
    </header>
  );
}