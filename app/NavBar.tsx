"use client";
import {
  Avatar,
  Box,
  Button,
  Container,
  DropdownMenu,
  Flex,
  Text,
} from "@radix-ui/themes";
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

  console.log(session?.user);
  return (
    <nav className=" border-b-2 mb-4 px-4 py-3">
      <Container>
        <Flex justify={"between"}>
          <Flex align={"center"} gap={"3"}>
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
          </Flex>
          <Box>
            {status === "authenticated" && (
              // <Link href={"/api/auth/signout"}>Log Out</Link>
              <DropdownMenu.Root>
                <DropdownMenu.Trigger>
                  <Avatar
                    src={session.user!.profile!}
                    fallback="?"
                    size={"2"}
                    radius="full"
                  />
                </DropdownMenu.Trigger>
                <DropdownMenu.Content>
                  <DropdownMenu.Label>
                    <Text size={"2"}>{session.user!.email}</Text>
                  </DropdownMenu.Label>
                  <DropdownMenu.Item onClick={() => signOut({ callbackUrl: "/" })} className="cursor-pointer">
                      Log Out
                  </DropdownMenu.Item>
                </DropdownMenu.Content>
              </DropdownMenu.Root>
            )}
            {status === "unauthenticated" && <Link href={"/login"}>Login</Link>}
          </Box>
        </Flex>
      </Container>
    </nav>
  );
};

export default NavBar;
