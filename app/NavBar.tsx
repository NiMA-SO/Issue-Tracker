"use client";
import Link from "next/link";
import React from "react";
import { AiFillBug } from "react-icons/ai";
// import { AiFillBug } from 'react-icons/ai'

const NavBar = () => {
  const link = [
    { label: "Dashboard", href: "/" },
    { label: "Issues", href: "/issues" },
  ];
  return (
    <nav className="flex gap-8 border-b-2 mb-4 px-4 h-[50px] items-center">
      <Link href={"/"}>
        <AiFillBug />
      </Link>
      <ul className="flex gap-8">
        {link.map((item,index) => (
          <li>
            <Link
              href={item.href}
              key={index}
              className="text-zinc-500 hover:text-zinc-800 transition-colors"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default NavBar;
