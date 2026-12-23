"use client";
import Pagination from "@/app/components/Pagination";
import { Issue } from "@prisma/client";
import IssueActions from "./IssueActions";
import IssueTable, { IssueQuery } from "./IssueTable";
import { Flex } from "@radix-ui/themes";
// interface Issue {
//   id: number;
//   title: string
//   status: string;
//   createdAt: Date;
// }

interface Props {
  issues: Issue[];
  searchParams: IssueQuery;
  page: number;
  pageSize: number;
  issueCount: any;
}

const IssuesClient = ({
  issues,
  searchParams,
  page,
  pageSize,
  issueCount,
}: Props) => {
  return (
    <Flex direction={'column'} gap={'3'}>
      <IssueActions />
      <IssueTable searchParams={searchParams} issues={issues} />
      <Pagination
        pageSize={pageSize}
        currentPage={page}
        itemCount={issueCount}
      />
    </Flex>
  );
};

export default IssuesClient;
