"use client";
import { Box, Card, Flex, Skeleton } from "@radix-ui/themes";

const LoadingIssueDetailPage = () => {
  return (
    <Box className="space-y-3 max-w-xl">
      <Skeleton height={"30px"} />
      <Flex gapX={"4"}>
        <Skeleton width={"40px"} height={"20px"} />
        <Skeleton>Fri May 22 2026</Skeleton>
      </Flex>
      <Card className="prose space-y-4">
        <Skeleton height={"20px"} />
        <Skeleton height={"20px"} />
        <Skeleton height={"20px"} width={"200px"} />
      </Card>
    </Box>
  );
};

export default LoadingIssueDetailPage;
