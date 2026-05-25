"use client";
import { Box, Button, Flex, TextField } from "@radix-ui/themes";
import React from "react";
import SimpleMDE from "react-simplemde-editor";
import 'easymde/dist/easymde.min.css'

const NewIssuePage = () => {
  return (
    <Flex direction={"column"} className="container mx-auto">
      <Box maxWidth={"600px"} className="space-y-4">
        <TextField.Root placeholder="Title" type="text" />
        <SimpleMDE placeholder="Description" />
        <Button>Submit New Issue</Button>
      </Box>
    </Flex>
  );
};

export default NewIssuePage;
