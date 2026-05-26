"use client";
import { Button, Callout, Flex, TextField } from "@radix-ui/themes";
import React, { useState } from "react";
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
  const [error , setError] = useState('')

  return (
    <Flex direction={"column"} className="container mx-auto space-y-4" >
      {error && <Callout.Root color="red" className="max-w-[600px]">
        <Callout.Text>
          {error}
        </Callout.Text>
      </Callout.Root>}
      <form
        className="space-y-4 max-w-[600px]"
        onSubmit={handleSubmit(async (data) => {
          try {
            await axios.post("/api/issues", data);
            router.push("/issues");
          } catch (error: any) {
            setError('An unexpected error occurred. ')
          }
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
          render={({ field }) => (
            <SimpleMDE placeholder="Description" {...field} />
          )}
        />
        <Button>Submit New Issue</Button>
      </form>
    </Flex>
  );
};

export default NewIssuePage;
