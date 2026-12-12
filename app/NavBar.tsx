"use client";
import {
  Avatar,
  Box,
  Button,
  Container,
  DropdownMenu,
  Flex,
  Skeleton,
  Text,
} from "@radix-ui/themes";
import classNames from "classnames";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AiFillBug } from "react-icons/ai";

const NavBar = () => {
  return (
    <nav className=" border-b-2 mb-4 px-4 py-3">
      <Container>
        <Flex justify={"between"}>
          <Flex align={"center"} gap={"3"}>
            <Link href={"/"}>
              <AiFillBug />
            </Link>
            <NavLinks />
          </Flex>
          <AuthStatus />
        </Flex>
      </Container>
    </nav>
  );
};

const NavLinks = () => {
  const currentPath = usePathname();

  const link = [
    { label: "Dashboard", href: "/" },
    { label: "Issues", href: "/issues/list" },
  ];

  return (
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
              "nav-link": true,
              "!text-zinc-900": link.href == currentPath,
            })}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
};

const AuthStatus = () => {
  const { status, data: session } = useSession();

  if (status == "loading") return <Skeleton height={"32px"} >Login</Skeleton>;

  if (status == "unauthenticated") return <Link className="nav-link h-8 flex items-center" href={"/login"}>Login</Link>;

  return (
    <Box>
      {/* 
      <Link href={"/api/auth/signout"}>Log Out</Link> */}
      <DropdownMenu.Root>
        <DropdownMenu.Trigger>
          <Avatar
            src={session!.user!.profile!}
            fallback="?"
            size={"2"}
            radius="full"
          />
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Label>
            <Text size={"2"}>{session!.user!.email}</Text>
          </DropdownMenu.Label>
          <DropdownMenu.Item
            onClick={() => signOut({ callbackUrl: "/" })}
            className="cursor-pointer"
          >
            Log Out
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    </Box>
  );
};

export default NavBar;
