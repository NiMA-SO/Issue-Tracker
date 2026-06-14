// app/issues/page.tsx (Server Component - بدون 'use client')
import { prisma } from "@/prisma/client";
import IssuesClient from "./IssuesClient";

const IssuesPage = async () => {
  const issues = await prisma.issue.findMany();

  return <IssuesClient issues={issues} />;
};

export const dynamic = "force-dynamic";

export default IssuesPage;
