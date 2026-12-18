// app/issues/page.tsx (Server Component - بدون 'use client')
import { prisma } from "@/prisma/client";
import IssuesClient from "./IssuesClient";
import { Issue, Status } from "@prisma/client";

const sortableFields = ["title", "status", "createdAt"] as const;
type SortField = (typeof sortableFields)[number];

interface Props {
  searchParams: { status: Status; orderBy: keyof Issue };
}

const IssuesPage = async ({ searchParams }: Props) => {
  // Validate status
  const statuses = Object.values(Status);
  const status = statuses.includes(searchParams.status)
    ? searchParams.status
    : undefined;

  // Validate orderBy
  const orderByField: SortField = sortableFields.includes(
    searchParams.orderBy as SortField,
  )
    ? (searchParams.orderBy as SortField)
    : "createdAt";

  // Prisma sorting
  const orderBy = {
    title: { title: "asc" as const },
    status: { status: "asc" as const },
    createdAt: { createdAt: "asc" as const },
  }[orderByField];

  // const orderBy = searchParams.orderBy
  //   ? { [searchParams.orderBy]: "asc" }
  //   : undefined;

  const issues = await prisma.issue.findMany({
    where: {
      status,
    },
    orderBy,
  });

  return <IssuesClient issues={issues} searchParams={searchParams} />;
};

export const dynamic = "force-dynamic";

export default IssuesPage;
