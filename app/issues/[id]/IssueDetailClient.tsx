"use client";
import { Issue } from "@prisma/client";
import { Box, Flex, Grid } from "@radix-ui/themes";
import EditIssueButton from "./EditIssueButton";
import IssueDetails from "./IssueDetails";
import DeleteIssueButton from "./DeleteIssueButton";

const IssueDetailClient = ({ issue }: { issue: Issue }) => {
  return (
    <Grid columns={{ initial: "1", sm: "5" }} gap="5">
      <Box className="space-y-3 md:col-span-4">
        <IssueDetails issue={issue} />
      </Box>
      <Box>
        <Flex direction={'column'} gap={'4'} justify={'center'}>
          <EditIssueButton issueId={issue.id} />
          <DeleteIssueButton issueId={issue.id} />
        </Flex>
      </Box>
    </Grid>
  );
};

export default IssueDetailClient;
