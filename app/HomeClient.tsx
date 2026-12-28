"use client";
import { prisma } from "@/prisma/client";
import { Flex, Grid } from "@radix-ui/themes";
import React from "react";
import IssueChart from "./IssueChart";
import IssueSummary from "./IssueSummary";
import LatestIssues, { IssueWithAssignee } from "./LatestIssues";


interface Props {
  open: number;
  inProgress: number;
  closed: number;
  issues: IssueWithAssignee[]
}
const HomeClient = ({ open, inProgress, closed, issues }: Props) => {


  return (
    <Grid columns={{ initial: "1", md: "2" }} gap={"5"}>
      <Flex direction={"column"} gap={"5"}>
        <IssueSummary closed={closed} inProgress={inProgress} open={open} />
        <IssueChart closed={closed} inProgress={inProgress} open={open} />
      </Flex>
      <LatestIssues issues={issues} />
    </Grid>
  );
};

export default HomeClient;
