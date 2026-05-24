"use client";
import { Box, Button, Flex, TextArea, TextField } from "@radix-ui/themes";
import React from "react";

const NewIssuePage = () => {
  return (
    <Flex direction={"column"} className="container mx-auto">
      <Box width={"300px"} className="space-y-4">
        <TextField.Root placeholder="Title" type="text" />
        <TextArea placeholder="Description" />
        <Button>Submit New Issue</Button>
      </Box>
    </Flex>
  );
};

export default NewIssuePage;
