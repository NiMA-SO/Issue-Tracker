"use client";
import { Box, Button, Flex, TextField } from "@radix-ui/themes";
import React from "react";
import SimpleMDE from "react-simplemde-editor";
import { useForm, Controller } from "react-hook-form";
import axios from "axios";
import { useRouter } from "next/navigation";
import "easymde/dist/easymde.min.css";

interface IssueForm {
  title: string;
  description: string;
}

const NewIssuePage = () => {
  const router = useRouter();
  const { register, control, handleSubmit } = useForm<IssueForm>();

  return (
    <Flex direction={"column"} className="container mx-auto">
      <form 
        className="space-y-4 max-w-[600px]"  
        onSubmit={handleSubmit(async (data) => {
          await axios.post('/api/issues', data)
          router.push('/issues')
        })}
        >
        <TextField.Root
          placeholder="Title"
          type="text"
          {...register("title")}
        />
        <Controller
          name="description"
          control={control}
          render={({ field }) => <SimpleMDE placeholder="Description" {...field} />}
        />
        <Button>Submit New Issue</Button>
      </form>
    </Flex>
  );
};

export default NewIssuePage;
