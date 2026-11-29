import { getHeroImages } from "@/lib/hero";
import HomeClient from "./HomeClient";

export default function Home() {
  const heroImages = getHeroImages();

  return <HomeClient heroImages={heroImages} />;
}
