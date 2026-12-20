"use client";

import { AudioLines, LockKeyhole } from "lucide-react";
import Link from "next/link";

import {
  VIRTUAL_OFFICE_MEMBERS,
  VIRTUAL_OFFICE_ONLINE_AVATARS,
  type OfficeMember,
} from "@/features/marketing-features/data/marketing-features-content";
import { MARKETING_PATHS } from "@/features/marketing-home/data/marketing-home-content";
import { useTranslation } from "@/i18n/use-translation";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600";

const TILE_CLASSES =
  "flex min-h-40 flex-col rounded-2xl border border-slate-200 bg-white/70 p-4";

function MemberAvatars({ members }: { members: readonly OfficeMember[] }) {
  return (
    <div className="flex items-center gap-2">
      {members.map((member) => (
        <span
          key={member.initials}
          className={cn(
            "flex size-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold leading-none",
            member.className,
          )}
        >
          {member.initials}
        </span>
      ))}
    </div>
  );
}

export function VirtualOfficeCard() {
  const { t } = useTranslation();

  return (
    <article className="flex h-full flex-col justify-center rounded-3xl bg-[#f1f0f6] p-6 sm:p-8 lg:p-10">
      <h3 className="text-heading-20 font-bold tracking-tight text-slate-950">
        {t("marketingFeatures.sixParts.virtualOffice.title")}
      </h3>

      <p className="mt-2 max-w-[36rem] text-sm leading-6 text-slate-600">
        {t("marketingFeatures.sixParts.virtualOffice.description")}
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className={TILE_CLASSES}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[13px] font-semibold leading-4 text-slate-700">
              {t("marketingFeatures.sixParts.virtualOffice.rooms.lobby")}
            </span>

            <span className="rounded-md bg-slate-200/80 px-1.5 py-0.5 text-[11px] font-semibold leading-4 text-slate-800">
              {t("marketingFeatures.sixParts.virtualOffice.rooms.public")}
            </span>
          </div>

          <div className="mt-7">
            <MemberAvatars members={VIRTUAL_OFFICE_MEMBERS.lobby} />
          </div>
        </div>

        <div className={TILE_CLASSES}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[13px] font-semibold leading-4 text-slate-700">
              {t("marketingFeatures.sixParts.virtualOffice.rooms.mentorRoom")}
            </span>

            <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium leading-4 text-slate-500">
              <LockKeyhole aria-hidden="true" className="size-3" />
              {t("marketingFeatures.sixParts.virtualOffice.rooms.private")}
            </span>
          </div>

          <div className="mt-3 flex min-h-24 flex-1 gap-2 rounded-xl border border-blue-300/80 bg-linear-to-br from-blue-50 via-sky-50 to-cyan-100 p-1.5">
            <div className="flex w-[57%] flex-col justify-between rounded-lg border-2 border-indigo-500/80 bg-linear-to-br from-indigo-100 via-blue-100 to-sky-100 p-2">
              <AudioLines
                aria-hidden="true"
                className="ms-auto size-3.5 text-blue-600"
                strokeWidth={2.2}
              />

              <span className="text-[11px] font-semibold leading-4 text-blue-900">
                {t("marketingFeatures.sixParts.virtualOffice.rooms.mentor")}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-end rounded-lg bg-cyan-100/80 p-2">
              <span className="text-[11px] font-semibold leading-4 text-sky-900">
                {t("marketingFeatures.sixParts.virtualOffice.rooms.student")}
              </span>
            </div>
          </div>
        </div>

        <div className={TILE_CLASSES}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[13px] font-semibold leading-4 text-slate-700">
              {t("marketingFeatures.sixParts.virtualOffice.rooms.lounge")}
            </span>

            <span className="text-xs font-medium leading-4 text-slate-500">
              {t(
                "marketingFeatures.sixParts.virtualOffice.rooms.proximityAudio",
              )}
            </span>
          </div>

          <div className="mt-7">
            <MemberAvatars members={VIRTUAL_OFFICE_MEMBERS.lounge} />
          </div>
        </div>

        <div className={TILE_CLASSES}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[13px] font-semibold leading-4 text-slate-700">
              {t("marketingFeatures.sixParts.virtualOffice.rooms.focusRoom")}
            </span>

            <span className="text-xs font-medium leading-4 text-slate-500">
              {t("marketingFeatures.sixParts.virtualOffice.rooms.quiet")}
            </span>
          </div>

          <div className="mt-7">
            <MemberAvatars members={VIRTUAL_OFFICE_MEMBERS.focus} />
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <div
            role="img"
            aria-label={t(
              "marketingFeatures.sixParts.virtualOffice.avatarsLabel",
            )}
            className="flex shrink-0 items-center"
          >
            {VIRTUAL_OFFICE_ONLINE_AVATARS.map((avatarClass, index) => (
              <span
                key={`${avatarClass}-${index}`}
                className={cn(
                  "-ms-2 size-6 rounded-full ring-2 ring-[#f1f0f6] first:ms-0",
                  avatarClass,
                )}
              />
            ))}
          </div>

          <p className="text-[13px] leading-5 text-slate-600">
            {t("marketingFeatures.sixParts.virtualOffice.onlineSummary")}
          </p>
        </div>

        <Link
          href={MARKETING_PATHS.demo}
          className={cn(
            "w-fit shrink-0 rounded-sm text-[13px] font-semibold leading-5 text-indigo-600 underline-offset-4 transition-colors hover:text-indigo-700 hover:underline",
            FOCUS_RING_CLASSES,
          )}
        >
          {t("marketingFeatures.sixParts.virtualOffice.demoCta")}
        </Link>
      </div>
    </article>
  );
}
