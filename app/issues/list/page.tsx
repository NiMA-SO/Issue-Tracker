// app/issues/page.tsx (Server Component - بدون 'use client')
import { prisma } from "@/prisma/client";
import IssuesClient from "./IssuesClient";
import { Issue, Status } from "@prisma/client";

interface Props {
  searchParams: { status: Status, orderBy : keyof Issue };
}

const IssuesPage = async ({ searchParams }: Props) => {
  const statuses = Object.values(Status);

  const status = statuses.includes(searchParams.status)
    ? searchParams.status
    : undefined;

  const issues = await prisma.issue.findMany({
    where: {
      status
    },
  });

  return <IssuesClient issues={issues} searchParams={searchParams} />;
};

export const dynamic = "force-dynamic";

export default IssuesPage;
