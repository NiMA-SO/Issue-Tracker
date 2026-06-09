"use client";
import { Issue } from "@prisma/client";
import { Box, Grid } from "@radix-ui/themes";
import EditIssueButton from "./EditIssueButton";
import IssueDetails from "./IssueDetails";

const IssueDetailClient = ({ issue }: { issue: Issue }) => {
  return (
    <Grid columns={{ initial: "1", md: "2" }} gap="5">
      <Box className="space-y-3">
        <IssueDetails issue={issue}/>
      </Box>
      <Box>
        <EditIssueButton issueId={issue.id} />
      </Box>
    </Grid>
  );
};

export default IssueDetailClient;
