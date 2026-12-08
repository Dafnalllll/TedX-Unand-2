export default function NavigationLabel({
  name,
  number,
  active,
}: {
  name: string;
  number: string;
  active: boolean;
}) {
  return (
    <span className={`orbital-label${active ? " is-active" : ""}`}>
      <span className="orbital-label-number">{number}</span>
      <span>{name}</span>
    </span>
  );
}
