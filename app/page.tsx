import { prisma } from "@/prisma/client";
import HomeClient from "./HomeClient";


export default async function Home() {
    const open = await prisma.issue.count({
    where: { status: "OPEN" },
  });

  const inProgress = await prisma.issue.count({
    where: { status: "IN_PROGRESS" },
  });

  const closed = await prisma.issue.count({
    where: { status: "CLOSED" },
  });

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


  return (
    <HomeClient closed={closed} inProgress={inProgress} open={open} issues={issues}/>
  );
}
