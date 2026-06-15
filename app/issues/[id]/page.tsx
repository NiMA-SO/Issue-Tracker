import { prisma } from "@/prisma/client";
import "@radix-ui/themes/styles.css";
import { notFound } from "next/navigation";
import IssueDetailClient from "./IssueDetailClient";

interface Props {
  params: { id: string };
}

const IssueDetailPage = async ({ params }: Props) => {
  const issue = await prisma.issue.findUnique({
    where: { id: parseInt(params.id) },
  });
  if (!issue) notFound();

  return <IssueDetailClient issue={issue} />;
};

export default IssueDetailPage;
