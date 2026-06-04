// app/issues/page.tsx (Server Component - بدون 'use client')
import { prisma } from "@/prisma/client";
import IssuesClient from "./IssuesClient";
import delay from 'delay'

const IssuesPage = async () => {
  const issues = await prisma.issue.findMany();
  await delay(2000)


  return <IssuesClient issues={issues} />;
};

export default IssuesPage;