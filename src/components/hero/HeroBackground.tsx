import Aurora from "../effects/Aurora";
import GridOverlay from "../effects/GridOverlay";
import Stars from "../effects/Stars";

export default function HeroBackground() {
  return (
    <>
      <Aurora />
      <Stars />
      <GridOverlay />
    </>
  );
}