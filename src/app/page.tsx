import Hero from "./(components)/Hero";
import Ribbon from "./(components)/Ribbon";
import Projects from "./(components)/Projects";
import More from "./(components)/More";
import Contact from "./(components)/Contact";
import MotionPreferences from "@/components/herbarium/MotionPreferences";

export default function Home() {
  return (
    <MotionPreferences>
      <Hero />
      <Ribbon />
      <Projects />
      <More />
      <Contact />
    </MotionPreferences>
  );
}
