import artPanel from "@/assets/images/Art panel.png";
import logoMark from "@/assets/images/Art panel.png";
import { useTranslation } from "@/i18n/use-translation";

// The panel background has no matching global token, so it lives here.
// const PANEL_BACKGROUND =
//   "radial-gradient(ellipse 60% 55% at 50% 50%, #352768 0%, #231f50 50%, #0f1631 100%)";

export function AuthBrandPanel() {
  const { t } = useTranslation();

  return (
    <aside
      className="relative hidden md:flex md:flex-col overflow-hidden px-5 py-3 text-white sm:px-10 
      lg:min-h-0 lg:pt-[clamp(1rem,4.33dvh,2.4375rem)] lg:pb-[clamp(1.5rem,9.45dvh,5.3125rem)]"
      // style={{ background: PANEL_BACKGROUND }}
    >
      <div
        dir="ltr"
        className="relative z-10 flex items-center gap-3 self-start"
      >
        <img
          src={logoMark}
          alt=""
          aria-hidden="true"
          className="size-8 shrink-0 object-contain"
        />

        <span className="text-heading-24 font-bold lowercase">
          {t("brand")}
        </span>
      </div>

      {/* Artwork fills the available panel space. */}
      <div className="absolute inset-0">
        <img
          src={artPanel}
          alt=""
          aria-hidden="true"
          className="size-full object-cover"
        />
      </div>

      <figure className="relative z-10 mt-auto hidden px-2 lg:block">
        <blockquote className="max-w-135 text-heading-20 font-bold">
          {t("testimonialQuote")}
        </blockquote>

        <figcaption className="body-md-regular mt-[clamp(0.5rem,calc(5.33dvh-1.5rem),1.5rem)] text-gray-400">
          {t("testimonialAuthor")}
        </figcaption>
      </figure>
    </aside>
  );
}
