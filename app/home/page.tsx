import type { Metadata } from "next";
import OrbitalNavigation from "../components/orbit/OrbitalNavigation";

export const metadata: Metadata = {
  title: "TEDxUniversitasAndalas — Ideas Worth Spreading",
  description:
    "A space for ideas to find their orbit. Explore TEDxUniversitasAndalas.",
};

export default function OrbitalHome() {
  return <OrbitalNavigation />;
}
