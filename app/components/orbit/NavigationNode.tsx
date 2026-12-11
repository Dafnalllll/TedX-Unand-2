import type { DestinationIndex } from "./content";
import { getDestinations } from "./content";
import { useLanguage } from "../../context/LanguageContext";

type NavigationNodeProps = {
  index: DestinationIndex;
  selectedIndex: DestinationIndex;
  hoveredIndex: DestinationIndex | null;
  onNodeRef: (element: HTMLButtonElement | null) => void;
  onSelect: (index: DestinationIndex) => void;
  onHover: (index: DestinationIndex | null) => void;
};

export default function NavigationNode({
  index,
  selectedIndex,
  hoveredIndex,
  onNodeRef,
  onSelect,
  onHover,
}: NavigationNodeProps) {
  const { language, t } = useLanguage();
  const destinations = getDestinations(language);
  const destination = destinations[index];
  const isActive = selectedIndex === index;
  const isHovered = hoveredIndex === index;
  const isHighlighted = isActive || isHovered;

  return (
    <button
      aria-label={`${destination.name}: ${t("showDetails")}`}
      aria-pressed={isActive}
      className={`key-nav-segment group pointer-events-auto absolute top-1/2 left-1/2 z-[4] flex h-[48px] w-[150px] -translate-x-1/2 -translate-y-1/2 items-center gap-2.5 px-3 text-left transition-[border-color,background-color,color,scale,box-shadow] duration-[240ms] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6fe2fa] motion-reduce:transition-none max-[760px]:h-[44px] max-[760px]:w-[132px] max-[390px]:w-[104px] max-[360px]:w-[96px] max-[390px]:gap-1.5 max-[390px]:px-2 ${
        isActive
          ? "is-active scale-[1.045] border-[rgba(98,216,239,.72)] bg-[rgba(8,30,42,.94)] text-[#f0fbff] shadow-[0_0_22px_rgba(55,197,225,.2)]"
          : isHovered
            ? "scale-[1.035] border-[rgba(98,216,239,.55)] bg-[rgba(8,27,38,.9)] text-[#e9fcff] shadow-[0_0_18px_rgba(55,197,225,.14)]"
            : "border-[rgba(164,218,234,.2)] bg-[rgba(5,11,18,.82)] text-[#a2b3bb] hover:border-[rgba(98,216,239,.42)] hover:bg-[rgba(8,27,38,.92)] hover:text-[#e9fcff]"
      }`}
      ref={onNodeRef}
      onBlur={() => onHover(null)}
      onClick={() => onSelect(index)}
      onFocus={() => onHover(index)}
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
      type="button"
    >
      <span
        aria-hidden="true"
        className={`key-nav-led h-1.5 w-1.5 flex-none rounded-full transition-[background-color,box-shadow,transform] duration-300 ${
          isHighlighted
            ? "scale-125 bg-[#72e7ff] shadow-[0_0_11px_rgba(98,216,239,.95)]"
            : "bg-[#526b76] group-hover:bg-[#72e7ff] group-hover:shadow-[0_0_9px_rgba(98,216,239,.75)]"
        }`}
      />
      <span
        className={`min-w-0 truncate font-mono text-[8px] tracking-[.08em] ${
          isHighlighted ? "text-[#72e7ff]" : "text-[#718995]"
        }`}
      >
        {destination.number}
      </span>
      <span className="truncate text-[9px] font-medium uppercase tracking-[.08em] max-[390px]:text-[8px] max-[390px]:tracking-[.03em]">
        {destination.name}
      </span>
    </button>
  );
}
