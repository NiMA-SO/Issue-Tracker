// app/issues/page.tsx (Server Component - بدون 'use client')
import { prisma } from "@/prisma/client";
import { Issue, Status } from "@prisma/client";
import IssuesClient from "./IssuesClient";
import { Metadata } from "next";

const sortableFields = ["title", "status", "createdAt"] as const;
type SortField = (typeof sortableFields)[number];

interface Props {
  searchParams: {
    status: Status;
    orderBy: keyof Issue;
    page: string;
  };
}

const IssuesPage = async ({ searchParams }: Props) => {
  // Validate status
  const statuses = Object.values(Status);
  const status = statuses.includes(searchParams.status)
    ? searchParams.status
    : undefined;

  const where = { status };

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

  const page = parseInt(searchParams.page) || 1;
  const pageSize = 10;

  const issues = await prisma.issue.findMany({
    where,
    orderBy,
    skip: (page - 1) * pageSize,
    take: pageSize,
  });

  const issueCount = await prisma.issue.count({ where })

  return (
    <IssuesClient
      issues={issues}
      searchParams={searchParams}
      page={page}
      pageSize={pageSize}
      issueCount={issueCount}
    />
  );
};

export const dynamic = "force-dynamic";


export const metadata: Metadata = {
  title: 'Issue Tracker - Issue List',
  description: 'View all project issues'
}

export default IssuesPage;
