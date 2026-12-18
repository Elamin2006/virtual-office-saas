import { z } from "zod";

const MAX_FOLDER_PATH_LENGTH = 200;

export const changeDriveFolderSchema = z.object({
  folderPath: z
    .string()
    .trim()
    .min(1, "Enter a destination folder.")
    .max(
      MAX_FOLDER_PATH_LENGTH,
      `Keep the folder path under ${MAX_FOLDER_PATH_LENGTH} characters.`,
    )
    .refine(
      (value) => !value.includes("\\"),
      "Use \"/\" to separate folder levels.",
    )
    .refine(
      (value) =>
        value
          .split("/")
          .every(
            (segment) =>
              segment.trim().length > 0 &&
              segment.trim() !== "." &&
              segment.trim() !== "..",
          ),
      "Add a folder name between each \"/\".",
    ),
});

export type ChangeDriveFolderFormValues = z.infer<
  typeof changeDriveFolderSchema
>;
