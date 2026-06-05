
import { prisma } from "@/prisma/client";
import delay from "delay";
import { notFound } from "next/navigation";
import IssueDetailClient from "./IssueDetailClient";
// import React from "react";

interface Props {
  params: { id: string };
}

const IssueDetailPage = async ({ params }: Props) => {
  const issue = await prisma.issue.findUnique({
    where: { id: parseInt(params.id) },
  });
  await delay(2000);
  if (!issue) notFound();

  return <IssueDetailClient issue={issue} />;
};

export default IssueDetailPage;
