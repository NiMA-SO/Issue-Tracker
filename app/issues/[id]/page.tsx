import { prisma } from "@/prisma/client";
import "@radix-ui/themes/styles.css";
import { notFound } from "next/navigation";
import IssueDetailClient from "./IssueDetailClient";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

interface Props {
  params: { id: string };
}

const IssueDetailPage = async ({ params }: Props) => {
  const issue = await prisma.issue.findUnique({
    where: { id: parseInt(params.id) },
  });
  const session = await getServerSession(authOptions);

  if (!issue) notFound();

  return <IssueDetailClient issue={issue} session={session} />;
};


export async function generateMetadata({params}:Props) {
  const issue = await prisma.issue.findUnique({ where: { id: parseInt(params.id) } })
  return {
    title : issue?.title,
    description: 'Detail of issue ' + issue?.id
  }
}

export default IssueDetailPage;
