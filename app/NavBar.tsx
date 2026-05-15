"use client";
import Link from "next/link";
import { usePathname } from 'next/navigation'
import React from "react";
import { AiFillBug } from "react-icons/ai";
import classNames from "classnames";

const NavBar = () => {

    const currentPath = usePathname();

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
        {link.map((link,index) => (
          <li key={index}>
            {/* <Link
              href={link.href}
              className={` hover:text-zinc-800 transition-colors ${currentPath == link.href ? 'text-zinc-900 ' : 'text-zinc-500'}`}
            >
              {item.label}
            </Link> */}
            <Link
              href={link.href}
              className={classNames({
                'text-zinc-900' : link.href == currentPath,
                'text-zinc-500' : link.href !== currentPath,
                'hover:text-zinc-800 transition-colors' : true
              })}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default NavBar;
