"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Plus, Trash2 } from "lucide-react";
import { useId, useState } from "react";
import {
  Controller,
  useFieldArray,
  useForm,
  type FieldPath,
} from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import type {
  WorkspaceMapInput,
  WorkspaceRecord,
} from "@/features/workspaces/api/workspaces-api";
import {
  createDefaultWorkspaceFormValues,
  workspaceFormSchema,
  workspaceFormValuesToMapInput,
  workspaceToFormValues,
  type WorkspaceFormValues,
} from "@/features/workspaces/schemas/workspace.schema";
import { getWorkspacesActionErrorMessage } from "@/features/workspaces/lib/workspace-display";
import { getFirstFieldError, isApiError } from "@/lib/api/errors";

const DIRECT_FIELD_ERRORS: ReadonlyArray<{
  apiField: string;
  formField: FieldPath<WorkspaceFormValues>;
}> = [
  { apiField: "name", formField: "name" },
  { apiField: "map.width", formField: "map.width" },
  { apiField: "map.height", formField: "map.height" },
  { apiField: "map.theme", formField: "map.theme" },
  { apiField: "map.spawn.x", formField: "map.spawn.x" },
  { apiField: "map.spawn.y", formField: "map.spawn.y" },
];

const NESTED_RECT_FIELD_PATTERN = /^map\.obstacles\.(\d+)\.(x|y|w|h)$/;
const NESTED_FURNITURE_FIELD_PATTERN =
  /^map\.furniture\.(\d+)\.(kind|x|y|w|h|rotated|solid)$/;

export interface WorkspaceFormSubmitPayload {
  name: string;
  map: WorkspaceMapInput;
}

interface WorkspaceFormDialogProps {
  mode: "create" | "edit";
  initialWorkspace?: WorkspaceRecord | null;
  onClose: () => void;
  onSubmit: (payload: WorkspaceFormSubmitPayload) => Promise<void>;
}

export function WorkspaceFormDialog({
  mode,
  initialWorkspace,
  onClose,
  onSubmit,
}: WorkspaceFormDialogProps) {
  const [formError, setFormError] = useState<string | null>(null);
  const titleId = useId();
  const nameId = useId();
  const widthId = useId();
  const heightId = useId();
  const themeId = useId();
  const spawnXId = useId();
  const spawnYId = useId();

  const form = useForm<WorkspaceFormValues>({
    resolver: zodResolver(workspaceFormSchema),
    defaultValues:
      mode === "edit" && initialWorkspace
        ? workspaceToFormValues(initialWorkspace)
        : createDefaultWorkspaceFormValues(),
  });

  const obstaclesArray = useFieldArray({
    control: form.control,
    name: "map.obstacles",
  });
  const furnitureArray = useFieldArray({
    control: form.control,
    name: "map.furniture",
  });

  const errors = form.formState.errors;
  const isSubmitting = form.formState.isSubmitting;

  function handleOpenChange(open: boolean) {
    if (!open && !isSubmitting) {
      onClose();
    }
  }

  function applyServerErrors(error: unknown) {
    if (!isApiError(error)) {
      setFormError(
        "We couldn't save the workspace. Check your connection and try again.",
      );
      return;
    }

    let hasFieldError = false;

    for (const { apiField, formField } of DIRECT_FIELD_ERRORS) {
      const message = getFirstFieldError(error, apiField);

      if (!message) {
        continue;
      }

      hasFieldError = true;
      form.setError(formField, { type: "server", message });
    }

    const currentValues = form.getValues();

    for (const [apiField, messages] of Object.entries(error.errors)) {
      const message = messages[0];

      if (!message) {
        continue;
      }

      const obstacleMatch = apiField.match(NESTED_RECT_FIELD_PATTERN);

      if (obstacleMatch) {
        const index = Number(obstacleMatch[1]);
        const key = obstacleMatch[2];

        if (index < currentValues.map.obstacles.length) {
          hasFieldError = true;
          form.setError(
            `map.obstacles.${index}.${key as "x" | "y" | "w" | "h"}`,
            { type: "server", message },
          );
        }

        continue;
      }

      const furnitureMatch = apiField.match(NESTED_FURNITURE_FIELD_PATTERN);

      if (furnitureMatch) {
        const index = Number(furnitureMatch[1]);
        const key = furnitureMatch[2] as
          | "kind"
          | "x"
          | "y"
          | "w"
          | "h"
          | "rotated"
          | "solid";

        if (index < currentValues.map.furniture.length) {
          hasFieldError = true;
          form.setError(`map.furniture.${index}.${key}`, {
            type: "server",
            message,
          });
        }
      }
    }

    if (!hasFieldError) {
      setFormError(
        getWorkspacesActionErrorMessage(
          error,
          "We couldn't save the workspace. Please try again.",
        ),
      );
    }
  }

  async function handleSubmit(values: WorkspaceFormValues) {
    if (isSubmitting) {
      return;
    }

    setFormError(null);
    form.clearErrors();

    try {
      await onSubmit({
        name: values.name.trim(),
        map: workspaceFormValuesToMapInput(values),
      });
    } catch (error) {
      applyServerErrors(error);
    }
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <form noValidate onSubmit={form.handleSubmit(handleSubmit)}>
          <DialogTitle id={titleId} className="text-heading-24">
            {mode === "edit" ? "Edit workspace" : "New workspace"}
          </DialogTitle>

          <DialogDescription className="mt-1.5">
            {mode === "edit"
              ? "Update the workspace name or replace its map definition."
              : "Create a workspace and define its map size, spawn point, obstacles, and furniture."}
          </DialogDescription>

          {formError ? (
            <p
              role="alert"
              className="body-sm-medium mt-4 rounded-lg bg-destructive/10 px-3.5 py-3 text-destructive"
            >
              {formError}
            </p>
          ) : null}

          <Field
            data-invalid={Boolean(errors.name)}
            className="mt-6"
          >
            <FieldLabel htmlFor={nameId}>Workspace name</FieldLabel>

            <Input
              id={nameId}
              autoComplete="off"
              placeholder="e.g. Masar HQ"
              maxLength={120}
              aria-invalid={Boolean(errors.name)}
              className="h-11!"
              {...form.register("name")}
            />

            <FieldError>{errors.name?.message}</FieldError>
          </Field>

          <section
            aria-labelledby={`${titleId}-map`}
            className="mt-6 rounded-xl border border-border bg-muted/30 p-4"
          >
            <h3
              id={`${titleId}-map`}
              className="body-sm-medium font-semibold text-foreground"
            >
              Map
            </h3>

            <p className="body-xs-regular mt-1 text-muted-foreground">
              Coordinates and dimensions are measured in tiles.
            </p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field data-invalid={Boolean(errors.map?.width)}>
                <FieldLabel htmlFor={widthId}>Width</FieldLabel>
                <Input
                  id={widthId}
                  type="number"
                  inputMode="numeric"
                  min={1}
                  step={1}
                  aria-invalid={Boolean(errors.map?.width)}
                  className="h-11!"
                  {...form.register("map.width")}
                />
                <FieldError>{errors.map?.width?.message}</FieldError>
              </Field>

              <Field data-invalid={Boolean(errors.map?.height)}>
                <FieldLabel htmlFor={heightId}>Height</FieldLabel>
                <Input
                  id={heightId}
                  type="number"
                  inputMode="numeric"
                  min={1}
                  step={1}
                  aria-invalid={Boolean(errors.map?.height)}
                  className="h-11!"
                  {...form.register("map.height")}
                />
                <FieldError>{errors.map?.height?.message}</FieldError>
              </Field>

              <Field data-invalid={Boolean(errors.map?.theme)}>
                <FieldLabel htmlFor={themeId}>Theme</FieldLabel>
                <Input
                  id={themeId}
                  autoComplete="off"
                  placeholder="e.g. midnight"
                  aria-invalid={Boolean(errors.map?.theme)}
                  className="h-11!"
                  {...form.register("map.theme")}
                />
                <FieldError>{errors.map?.theme?.message}</FieldError>
              </Field>

              <div className="grid grid-cols-2 gap-3">
                <Field data-invalid={Boolean(errors.map?.spawn?.x)}>
                  <FieldLabel htmlFor={spawnXId}>Spawn X</FieldLabel>
                  <Input
                    id={spawnXId}
                    type="number"
                    inputMode="numeric"
                    min={0}
                    step={1}
                    aria-invalid={Boolean(errors.map?.spawn?.x)}
                    className="h-11!"
                    {...form.register("map.spawn.x")}
                  />
                  <FieldError>{errors.map?.spawn?.x?.message}</FieldError>
                </Field>

                <Field data-invalid={Boolean(errors.map?.spawn?.y)}>
                  <FieldLabel htmlFor={spawnYId}>Spawn Y</FieldLabel>
                  <Input
                    id={spawnYId}
                    type="number"
                    inputMode="numeric"
                    min={0}
                    step={1}
                    aria-invalid={Boolean(errors.map?.spawn?.y)}
                    className="h-11!"
                    {...form.register("map.spawn.y")}
                  />
                  <FieldError>{errors.map?.spawn?.y?.message}</FieldError>
                </Field>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="body-sm-medium font-semibold text-foreground">
                    Obstacles
                  </h4>
                  <p className="body-xs-regular text-muted-foreground">
                    Rectangular blocked areas on the map.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    obstaclesArray.append({ x: "0", y: "0", w: "1", h: "1" })
                  }
                  className="body-xs-medium inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-foreground transition-colors hover:bg-muted"
                >
                  <Plus aria-hidden="true" className="size-3.5" />
                  Add obstacle
                </button>
              </div>

              {obstaclesArray.fields.length === 0 ? (
                <p className="body-xs-regular mt-3 text-muted-foreground">
                  No obstacles added.
                </p>
              ) : (
                <div className="mt-3 space-y-3">
                  {obstaclesArray.fields.map((field, index) => {
                    const rowErrors = errors.map?.obstacles?.[index];

                    return (
                      <div
                        key={field.id}
                        className="rounded-lg border border-border bg-card p-3"
                      >
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {(["x", "y", "w", "h"] as const).map((key) => (
                            <div key={key} className="min-w-0">
                              <label
                                htmlFor={`${titleId}-obstacle-${field.id}-${key}`}
                                className="body-xs-regular mb-1 block text-muted-foreground"
                              >
                                {key.toUpperCase()}
                              </label>
                              <Input
                                id={`${titleId}-obstacle-${field.id}-${key}`}
                                type="number"
                                inputMode="numeric"
                                min={key === "w" || key === "h" ? 1 : 0}
                                step={1}
                                aria-label={`Obstacle ${index + 1} ${key}`}
                                aria-invalid={Boolean(rowErrors?.[key])}
                                className="h-9! px-2.5"
                                {...form.register(
                                  `map.obstacles.${index}.${key}`,
                                )}
                              />
                              <FieldError>
                                {rowErrors?.[key]?.message}
                              </FieldError>
                            </div>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => obstaclesArray.remove(index)}
                          className="body-xs-medium mt-2 inline-flex items-center gap-1 text-destructive hover:underline"
                        >
                          <Trash2 aria-hidden="true" className="size-3.5" />
                          Remove obstacle
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="body-sm-medium font-semibold text-foreground">
                    Furniture
                  </h4>
                  <p className="body-xs-regular text-muted-foreground">
                    Optional width, height, rotation, and collision settings.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    furnitureArray.append({
                      kind: "desk",
                      x: "0",
                      y: "0",
                      w: "",
                      h: "",
                      rotated: false,
                      solid: true,
                    })
                  }
                  className="body-xs-medium inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-foreground transition-colors hover:bg-muted"
                >
                  <Plus aria-hidden="true" className="size-3.5" />
                  Add furniture
                </button>
              </div>

              {furnitureArray.fields.length === 0 ? (
                <p className="body-xs-regular mt-3 text-muted-foreground">
                  No furniture added.
                </p>
              ) : (
                <div className="mt-3 space-y-3">
                  {furnitureArray.fields.map((field, index) => {
                    const rowErrors = errors.map?.furniture?.[index];

                    return (
                      <div
                        key={field.id}
                        className="rounded-lg border border-border bg-card p-3"
                      >
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                          <div className="col-span-2 min-w-0 sm:col-span-1">
                            <label
                              htmlFor={`${titleId}-furniture-${field.id}-kind`}
                              className="body-xs-regular mb-1 block text-muted-foreground"
                            >
                              Kind
                            </label>
                            <Input
                              id={`${titleId}-furniture-${field.id}-kind`}
                              autoComplete="off"
                              placeholder="desk"
                              aria-label={`Furniture ${index + 1} kind`}
                              aria-invalid={Boolean(rowErrors?.kind)}
                              className="h-9! px-2.5"
                              {...form.register(
                                `map.furniture.${index}.kind`,
                              )}
                            />
                            <FieldError>{rowErrors?.kind?.message}</FieldError>
                          </div>

                          {(["x", "y", "w", "h"] as const).map((key) => (
                            <div key={key} className="min-w-0">
                              <label
                                htmlFor={`${titleId}-furniture-${field.id}-${key}`}
                                className="body-xs-regular mb-1 block text-muted-foreground"
                              >
                                {key.toUpperCase()}
                                {key === "w" || key === "h" ? " (opt.)" : ""}
                              </label>
                              <Input
                                id={`${titleId}-furniture-${field.id}-${key}`}
                                type="number"
                                inputMode="numeric"
                                min={key === "w" || key === "h" ? 1 : 0}
                                step={1}
                                aria-label={`Furniture ${index + 1} ${key}`}
                                aria-invalid={Boolean(rowErrors?.[key])}
                                className="h-9! px-2.5"
                                {...form.register(
                                  `map.furniture.${index}.${key}`,
                                )}
                              />
                              <FieldError>
                                {rowErrors?.[key]?.message}
                              </FieldError>
                            </div>
                          ))}
                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-6">
                          <Controller
                            control={form.control}
                            name={`map.furniture.${index}.rotated`}
                            render={({ field: controllerField }) => (
                              <label className="body-xs-regular inline-flex cursor-pointer items-center gap-2 text-foreground">
                                <Switch
                                  checked={controllerField.value}
                                  onCheckedChange={controllerField.onChange}
                                  onBlur={controllerField.onBlur}
                                  aria-label={`Furniture ${index + 1} rotated`}
                                />
                                Rotated
                              </label>
                            )}
                          />

                          <Controller
                            control={form.control}
                            name={`map.furniture.${index}.solid`}
                            render={({ field: controllerField }) => (
                              <label className="body-xs-regular inline-flex cursor-pointer items-center gap-2 text-foreground">
                                <Switch
                                  checked={controllerField.value}
                                  onCheckedChange={controllerField.onChange}
                                  onBlur={controllerField.onBlur}
                                  aria-label={`Furniture ${index + 1} solid`}
                                />
                                Solid
                              </label>
                            )}
                          />

                          <button
                            type="button"
                            onClick={() => furnitureArray.remove(index)}
                            className="body-xs-medium ml-auto inline-flex items-center gap-1 text-destructive hover:underline"
                          >
                            <Trash2 aria-hidden="true" className="size-3.5" />
                            Remove furniture
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
            <Button
              type="button"
              variant="outline"
              size="48"
              disabled={isSubmitting}
              onClick={() => handleOpenChange(false)}
              className="h-10! w-auto! rounded-lg border border-slate-300 px-5 text-base! font-medium! text-foreground! disabled:text-muted-foreground!"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              size="48"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
              className="h-10! w-auto! rounded-lg px-5 text-base! font-medium! disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <LoaderCircle aria-hidden="true" className="animate-spin" />
                  Saving…
                </>
              ) : mode === "edit" ? (
                "Save workspace"
              ) : (
                "Create workspace"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
