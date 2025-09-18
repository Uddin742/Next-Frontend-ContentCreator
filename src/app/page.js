import Hero from "@/components/Hero";
import Beginning from "@/components/Beginning";
import Awards from "@/components/Awards";
import Press from "@/components/Press";
import Brands from "@/components/Brands";
import Award_Scroll from "@/components/Awards_Scroll";

export default function Home() {
  return (
    <>
      <Hero />
      <Beginning />

      <Award_Scroll />
      <Press />
      <Brands />

      {/* <Awards /> */}
    </>
  );
}
