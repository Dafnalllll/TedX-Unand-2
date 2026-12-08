import type { CSSOrbitProperties, DestinationIndex } from "./content";
import { getDestinations } from "./content";
import NavigationLabel from "./NavigationLabel";
import { useLanguage } from "../../context/LanguageContext";

type NavigationNodeProps = {
  index: DestinationIndex;
  selectedIndex: DestinationIndex;
  hoveredIndex: DestinationIndex | null;
  onSelect: (index: DestinationIndex) => void;
  onHover: (index: DestinationIndex | null) => void;
};

export default function NavigationNode({
  index,
  selectedIndex,
  hoveredIndex,
  onSelect,
  onHover,
}: NavigationNodeProps) {
  const { language, t } = useLanguage();
  const destinations = getDestinations(language);
  const destination = destinations[index];
  const angle = index * 60;
  const radius =
    index % 3 === 0
      ? "clamp(128px, 17.5vw, 218px)"
      : index % 3 === 1
        ? "clamp(152px, 21vw, 260px)"
        : "clamp(138px, 19.2vw, 238px)";
  const orbitStyle: CSSOrbitProperties = {
    "--orbit-radius": radius,
    "--orbit-speed": `${78 + index * 7}s`,
    "--orbit-angle": `${angle}deg`,
  };
  const isActive = selectedIndex === index;
  const isHovered = hoveredIndex === index;

  return (
    <div
      className={`orbital-node-track track-${index}${isActive ? " is-focus" : ""}${isHovered ? " is-hovered" : ""}`}
      style={orbitStyle}
    >
      <button
        aria-label={`${destination.name}: ${t("showDetails")}`}
        aria-pressed={isActive}
        className={`orbital-node${isActive ? " is-active" : ""}`}
        onBlur={() => onHover(null)}
        onClick={() => onSelect(index)}
        onFocus={() => onHover(index)}
        onMouseEnter={() => onHover(index)}
        onMouseLeave={() => onHover(null)}
        type="button"
      >
        <span aria-hidden="true" className="orbital-node-core" />
        <NavigationLabel
          active={isActive}
          name={destination.name}
          number={destination.number}
        />
      </button>
    </div>
  );
}
