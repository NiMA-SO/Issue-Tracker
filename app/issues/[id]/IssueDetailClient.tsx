"use client";
import IssueStatusBadge from "@/app/components/IssueStatusBadge";
import { Issue } from "@prisma/client";
import { Card, Flex, Heading, Text } from "@radix-ui/themes";
import React from "react";

const IssueDetailClient = ({ issue }: { issue: Issue }) => {
  return (
    <div className="space-y-3">
      <Heading as="h1">{issue.title}</Heading>
      <Flex gapX={'4'}> 
        <IssueStatusBadge status={issue.status} />
        <Text>{issue.createdAt.toDateString()}</Text>
      </Flex>
      <Card>

      <p>{issue.description}</p>
      </Card>
    </div>
  );
};

export default IssueDetailClient;
