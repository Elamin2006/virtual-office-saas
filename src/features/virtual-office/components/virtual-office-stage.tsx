import Image from "next/image";

import office from "@/assets/images/Product shot.png";
import { VirtualOfficeControls } from "@/features/virtual-office/components/virtual-office-controls";
import { VirtualOfficeOnlinePanel } from "@/features/virtual-office/components/virtual-office-online-panel";
import {
  VIRTUAL_OFFICE_CURRENT_ROOM,
  VIRTUAL_OFFICE_PEER_PARTICIPANT,
} from "@/features/virtual-office/data/virtual-office-mock";

interface VirtualOfficeStageProps {
  currentUserInitials: string;
  currentUserName: string;
}

export function VirtualOfficeStage({
  currentUserInitials,
  currentUserName,
}: VirtualOfficeStageProps) {
  return (
    <section
      aria-label={`Virtual office — ${VIRTUAL_OFFICE_CURRENT_ROOM}`}
      className="relative isolate h-135 w-full overflow-hidden rounded-2xl bg-[#101a44]
       text-white shadow-sm sm:h-155 xl:h-[clamp(640px,72dvh,740px)]"
    >
      {/* Office illustration filling the whole stage. */}
      <Image
        src={office}
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <VirtualOfficeOnlinePanel />

      <div className="absolute top-4 right-4 z-20 rounded-xl bg-slate-950/80 px-4 py-3 
      backdrop-blur-md sm:top-5 sm:right-6">
        <p className="body-xs-regular text-slate-300">You are in</p>

        <p className="body-md-medium mt-0.5 font-semibold text-white">
          {VIRTUAL_OFFICE_CURRENT_ROOM}
        </p>

        <p className="body-xs-regular mt-1 text-slate-300">Prototype demo</p>
      </div>

      <div className="absolute bottom-19 left-1/2 z-20 flex -translate-x-1/2 gap-1.5 rounded-2xl bg-slate-950/95 p-1.5 shadow-2xl backdrop-blur-md sm:bottom-[92px]">
        <div className="relative flex h-18 w-25 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-cyan-400 via-sky-500 to-blue-600 sm:h-[84px] sm:w-[116px]">
          <span className="text-2xl font-bold tracking-tight text-white">
            {currentUserInitials}
          </span>

          <span className="absolute right-2 bottom-1.5 rounded-md bg-black/35 px-1.5 py-0.5 text-xs leading-4 font-medium text-white">
            You
          </span>
        </div>

        <div className="relative flex h-18 w-25 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-800 sm:h-[84px] sm:w-[116px]">
          <span className="text-2xl font-bold tracking-tight text-white">
            {VIRTUAL_OFFICE_PEER_PARTICIPANT.initials}
          </span>

          <span className="absolute right-2 bottom-1.5 rounded-md bg-black/35 px-1.5 py-0.5 text-xs leading-4 font-medium text-white">
            {VIRTUAL_OFFICE_PEER_PARTICIPANT.name}
          </span>
        </div>
      </div>

      <VirtualOfficeControls />

      <div className="absolute right-6 bottom-5 z-20 hidden max-w-55 rounded-xl bg-slate-950/60 p-4 backdrop-blur-md lg:block">
        <p className="body-xs-regular text-slate-300">
          Static prototype demo. Movement, proximity audio, meetings, and
          presence are not connected.
        </p>
      </div>

      <span className="sr-only">
        {currentUserName} is in {VIRTUAL_OFFICE_CURRENT_ROOM}.
      </span>
    </section>
  );
}
