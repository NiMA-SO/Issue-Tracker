import { prisma } from "@/prisma/client";
import LatestIssuesTable from "./LatestIssuesTable";

const LatestIssues = async () => {
  const issues = await prisma.issue.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
    include: {
      assignedToUser: {
        select: {
          profile: true,
        },
      },
    },
  });
  return <LatestIssuesTable issues={issues} />;
};

export default LatestIssues;
