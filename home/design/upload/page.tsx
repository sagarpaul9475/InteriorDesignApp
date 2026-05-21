"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"

import { TAGS } from "@/utils/dummy"
import { UploadDropzone } from "@/utils/uploadthing"

import { joiResolver } from "@hookform/resolvers/joi"

import axios from "axios"
import Joi from "joi"

import { SubmitHandler, useForm } from "react-hook-form"

import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

interface IFormInput {
  description: string
  shotUrl: string
  tags: string[]
  title: string
}

const schema = Joi.object({
  description: Joi.string()
    .min(20)
    .max(1000)
    .required()
    .messages({
      "string.empty": `Description cannot be empty`,
      "any.required": `Please provide a description for your shot`,
      "string.min": `Description should have a minimum length of 20`,
      "string.max": `Description should have a maximum length of 1000`,
    }),

  shotUrl: Joi.string().required().messages({
    "string.empty": `Shot Url cannot be empty`,
    "any.required":
      `Please provide a URL for your shot.`,
  }),

  title: Joi.string().required().messages({
    "string.empty": `Title cannot be empty`,
    "any.required":
      `Please provide a title for your shot.`,
  }),

  tags: Joi.array()
    .items(Joi.string())
    .required()
    .messages({
      "any.required":
        `Please provide tags for your shot.`,
    }),
})

const Upload = () => {
  const router = useRouter()

  const [loading, setLoading] = useState<boolean>(false)

  const form = useForm<IFormInput>({
    resolver: joiResolver(schema),
    defaultValues: {
      description: "",
      shotUrl: "",
      tags: [],
      title: "",
    },
  })

  const onSubmit: SubmitHandler<IFormInput> = async (
    val
  ) => {
    setLoading(true)

    toast.info("Uploading Shot...")

    try {
      const { data } = await axios.post("/api/shots", {
        role: "vendor",
        description: val.description,

        images: [
          {
            title: "Hotel Room",
            url: val.shotUrl,
          },
        ],

        tags: val.tags,

        category: "Furniture",

        title: val.title,

        owner: localStorage.getItem("v_id"),
      })

      if (!data) {
        return
      }

      toast.success("Shot uploaded successfully")

      router.push(`/designs/${data.shot._id}`)
    } catch (error) {
      toast.error("Shot upload failed")
    } finally {
      setLoading(false)
    }
  }

  function addTags(tag: string, tags: string[]) {
    if (tags) {
      return [...tags, tag]
    } else {
      return [tag]
    }
  }

  return (
    <>
      <h1 className="mt-2 text-center text-2xl font-semibold">
        What have you been working on?
      </h1>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-6"
        >
          {/* TITLE */}
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Title</FormLabel>

                <FormControl>
                  <Input
                    placeholder="Enter title"
                    {...field}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          {/* DESCRIPTION */}
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>

                <FormControl>
                  <Textarea
                    rows={12}
                    placeholder="Tell us about your design..."
                    {...field}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          {/* UPLOAD */}
          <p className="text-muted-foreground">
            Upload Shot
          </p>

          <UploadDropzone
            endpoint="imageUploader"
            className="h-60 w-full rounded bg-background px-4 py-8"
            onClientUploadComplete={(res) => {
              form.setValue("shotUrl", res[0].url)

              setLoading(false)
            }}
            onUploadBegin={() => {
              setLoading(true)
            }}
            onUploadError={(error: Error) => {
              toast.error(error.message)
            }}
            config={{
              mode: "auto",
            }}
          />

          {/* TAGS */}
          <FormField
            control={form.control}
            name="tags"
            render={() => (
              <FormItem>
                <FormLabel className="mb-2 text-base">
                  Tags
                </FormLabel>

                <div className="flex flex-wrap gap-2">
                  {TAGS.map((tag) => (
                    <FormField
                      key={tag.id}
                      control={form.control}
                      name="tags"
                      render={({ field }) => {
                        return (
                          <FormItem
                            key={tag.id}
                            className="flex items-center gap-2"
                          >
                            <FormControl>
                              <Checkbox
                                checked={field.value?.includes(
                                  tag.name
                                )}
                                onCheckedChange={(checked) => {
                                  return checked
                                    ? field.onChange(
                                        addTags(
                                          tag.name,
                                          field.value || []
                                        )
                                      )
                                    : field.onChange(
                                        field.value?.filter(
                                          (value) =>
                                            value !== tag.name
                                        )
                                      )
                                }}
                              />
                            </FormControl>

                            <FormLabel className="font-normal">
                              {tag.name}
                            </FormLabel>
                          </FormItem>
                        )
                      }}
                    />
                  ))}
                </div>

                <FormMessage />
              </FormItem>
            )}
          />

          {/* SUBMIT BUTTON */}
          <Button
            type="submit"
            className="w-full"
            disabled={loading}
          >
            {loading ? "Uploading..." : "Upload Shot"}
          </Button>
        </form>
      </Form>
    </>
  )
}

export default Upload