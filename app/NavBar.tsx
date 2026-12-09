"use client";
import { Box, Button } from "@radix-ui/themes";
import classNames from "classnames";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AiFillBug } from "react-icons/ai";

const NavBar = () => {
  const currentPath = usePathname();
  const { status, data: session } = useSession();

  const link = [
    { label: "Dashboard", href: "/" },
    { label: "Issues", href: "/issues/list" },
  ];
  return (
    <nav className="flex gap-8 border-b-2 mb-4 px-4 h-[50px] items-center">
      <Link href={"/"}>
        <AiFillBug />
      </Link>
      <ul className="flex gap-8">
        {link.map((link, index) => (
          <li key={link.href}>
            {/* <Link
              href={link.href}
              className={` hover:text-zinc-800 transition-colors ${currentPath == link.href ? 'text-zinc-900 ' : 'text-zinc-500'}`}
            >
              {item.label}
            </Link> */}
            <Link
              href={link.href}
              className={classNames({
                "text-zinc-900": link.href == currentPath,
                "text-zinc-500": link.href !== currentPath,
                "hover:text-zinc-800 transition-colors": true,
              })}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
      <Box>
        {status === "authenticated" && (
          // <Link href={"/api/auth/signout"}>Log Out</Link>
          <Button onClick={() => signOut({ callbackUrl: "/" })}>Log Out</Button>
        )}
        {status === "unauthenticated" && <Link href={"/login"}>Login</Link>}
      </Box>
    </nav>
  );
};

export default NavBar;
