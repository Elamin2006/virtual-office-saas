import { z } from "zod";

import type {
  WorkspaceMapInput,
  WorkspaceRecord,
} from "@/features/workspaces/api/workspaces-api";

const MAX_WORKSPACE_NAME_LENGTH = 120;

function requiredIntegerString(
  label: string,
  minimum: number,
): z.ZodString {
  return z
    .string()
    .trim()
    .min(1, `Enter ${label}.`)
    .regex(/^-?\d+$/, `Use a whole number for ${label}.`)
    .refine(
      (value) => Number(value) >= minimum,
      `Use ${minimum} or more for ${label}.`,
    );
}

function optionalPositiveIntegerString(label: string): z.ZodString {
  return z
    .string()
    .trim()
    .refine(
      (value) =>
        value.length === 0 ||
        (/^\d+$/.test(value) && Number(value) >= 1),
      `Use a whole number of 1 or more for ${label}, or leave it blank.`,
    );
}

const mapRectFormSchema = z.object({
  x: requiredIntegerString("x", 0),
  y: requiredIntegerString("y", 0),
  w: requiredIntegerString("width", 1),
  h: requiredIntegerString("height", 1),
});

const mapFurnitureFormSchema = z.object({
  kind: z.string().trim().min(1, "Enter a furniture kind."),
  x: requiredIntegerString("x", 0),
  y: requiredIntegerString("y", 0),
  w: optionalPositiveIntegerString("width"),
  h: optionalPositiveIntegerString("height"),
  rotated: z.boolean(),
  solid: z.boolean(),
});

export const workspaceFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter a workspace name.")
    .max(
      MAX_WORKSPACE_NAME_LENGTH,
      `Workspace name must be ${MAX_WORKSPACE_NAME_LENGTH} characters or fewer.`,
    ),
  map: z.object({
    width: requiredIntegerString("map width", 1),
    height: requiredIntegerString("map height", 1),
    theme: z.string().trim().min(1, "Enter a map theme."),
    spawn: z.object({
      x: requiredIntegerString("spawn x", 0),
      y: requiredIntegerString("spawn y", 0),
    }),
    obstacles: z.array(mapRectFormSchema),
    furniture: z.array(mapFurnitureFormSchema),
  }),
});

export type WorkspaceFormValues = z.infer<typeof workspaceFormSchema>;

export function createDefaultWorkspaceFormValues(): WorkspaceFormValues {
  return {
    name: "",
    map: {
      width: "20",
      height: "14",
      theme: "midnight",
      spawn: { x: "2", y: "2" },
      obstacles: [],
      furniture: [],
    },
  };
}

export function workspaceToFormValues(
  workspace: WorkspaceRecord,
): WorkspaceFormValues {
  return {
    name: workspace.name,
    map: {
      width: String(workspace.map.width),
      height: String(workspace.map.height),
      theme: workspace.map.theme,
      spawn: {
        x: String(workspace.map.spawn.x),
        y: String(workspace.map.spawn.y),
      },
      obstacles: workspace.map.obstacles.map((obstacle) => ({
        x: String(obstacle.x),
        y: String(obstacle.y),
        w: String(obstacle.w),
        h: String(obstacle.h),
      })),
      furniture: workspace.map.furniture.map((item) => ({
        kind: item.kind,
        x: String(item.x),
        y: String(item.y),
        w: typeof item.w === "number" ? String(item.w) : "",
        h: typeof item.h === "number" ? String(item.h) : "",
        rotated: Boolean(item.rotated),
        solid: Boolean(item.solid),
      })),
    },
  };
}

export function workspaceFormValuesToMapInput(
  values: WorkspaceFormValues,
): WorkspaceMapInput {
  return {
    width: Number(values.map.width),
    height: Number(values.map.height),
    theme: values.map.theme.trim(),
    spawn: {
      x: Number(values.map.spawn.x),
      y: Number(values.map.spawn.y),
    },
    obstacles: values.map.obstacles.map((obstacle) => ({
      x: Number(obstacle.x),
      y: Number(obstacle.y),
      w: Number(obstacle.w),
      h: Number(obstacle.h),
    })),
    furniture: values.map.furniture.map((item) => {
      const furniture: WorkspaceMapInput["furniture"][number] = {
        kind: item.kind.trim(),
        x: Number(item.x),
        y: Number(item.y),
        rotated: item.rotated,
        solid: item.solid,
      };

      if (item.w.trim().length > 0) {
        furniture.w = Number(item.w);
      }

      if (item.h.trim().length > 0) {
        furniture.h = Number(item.h);
      }

      return furniture;
    }),
  };
}

export { MAX_WORKSPACE_NAME_LENGTH };
