"use client";

import { Users } from "lucide-react";
import { useId, useState } from "react";

import {
  VIRTUAL_OFFICE_ONLINE_COUNT,
  VIRTUAL_OFFICE_ONLINE_MEMBERS,
} from "@/features/virtual-office/data/virtual-office-mock";
import { cn } from "@/lib/utils";

export function VirtualOfficeOnlinePanel() {
  const [isOpenOnMobile, setIsOpenOnMobile] = useState(false);

  const panelId = useId();

  return (
    <>
      <button
        type="button"
        aria-controls={panelId}
        aria-expanded={isOpenOnMobile}
        aria-label={`Online members (${VIRTUAL_OFFICE_ONLINE_COUNT})`}
        onClick={() => setIsOpenOnMobile((current) => !current)}
        className="body-sm-medium absolute top-4 left-4 z-30 inline-flex h-10 items-center gap-2 rounded-xl bg-slate-950/90 px-3 text-white shadow-lg backdrop-blur-md transition-colors hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:hidden"
      >
        <Users aria-hidden="true" className="size-4" />
        Online · {VIRTUAL_OFFICE_ONLINE_COUNT}
      </button>

      <aside
        id={panelId}
        aria-label="Online members (demo data)"
        className={cn(
          "absolute top-16 left-4 z-20 w-[240px] rounded-2xl bg-slate-950/95 p-5 text-white shadow-2xl backdrop-blur-md sm:top-4 sm:left-4 sm:block lg:top-5 lg:left-6",
          isOpenOnMobile ? "block" : "hidden",
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-semibold tracking-tight">
            Online · {VIRTUAL_OFFICE_ONLINE_COUNT}
          </h2>

          <span className="body-xs-medium rounded-md bg-white/10 px-1.5 py-0.5 text-slate-300">
            Demo data
          </span>
        </div>

        <ul className="mt-4 flex flex-col gap-2.5">
          {VIRTUAL_OFFICE_ONLINE_MEMBERS.map((member) => (
            <li key={member.id} className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className={cn(
                  "body-xs-medium flex size-8 shrink-0 items-center justify-center rounded-full text-white",
                  member.avatarClassName,
                )}
              >
                {member.initials}
              </span>

              <div className="min-w-0">
                <p className="body-sm-medium truncate leading-5 text-white">
                  {member.name}
                </p>

                <p className="body-xs-regular truncate text-slate-400">
                  {member.location}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
}
