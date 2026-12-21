import Image from "next/image";
import Link from "next/link";

import logoMark from "@/assets/images/Mark.png";
import { MARKETING_PATHS } from "@/features/marketing-home/data/marketing-home-content";
import { cn } from "@/lib/utils";

interface MarketingLogoProps {
  className?: string;
  onClick?: () => void;
}

export function MarketingLogo({ className, onClick }: MarketingLogoProps) {
  return (
    <Link
      href={MARKETING_PATHS.home}
      onClick={onClick}
      className={cn(
        "inline-flex shrink-0 items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600",
        className,
      )}
    >
      <Image
        src={logoMark}
        alt=""
        aria-hidden="true"
        width={28}
        height={28}
        loading="eager"
        className="size-7 shrink-0 object-contain"
      />

      <span className="text-xl font-bold lowercase tracking-tight text-foreground">
        cirvo
      </span>
    </Link>
  );
}
