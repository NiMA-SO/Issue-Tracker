"use client";
import IssueStatusBadge from "@/app/components/IssueStatusBadge";
import { Issue } from "@prisma/client";
import { Card, Flex, Heading, Text } from "@radix-ui/themes";
import ReactMarkdown from 'react-markdown'


const IssueDetailClient = ({ issue }: { issue: Issue }) => {
  return (
    <div className="space-y-3">
      <Heading as="h1">{issue.title}</Heading>
      <Flex gapX={'4'}> 
        <IssueStatusBadge status={issue.status} />
        <Text>{issue.createdAt.toDateString()}</Text>
      </Flex>
      <Card className="prose">

      <ReactMarkdown>{issue.description}</ReactMarkdown>
      </Card>
    </div>
  );
};

export default IssueDetailClient;
