import Hero from "@/components/home/Hero";
import MissionVision from "@/components/home/MissionVision";
import Stats from "@/components/home/Stats";
import Testimonials from "@/components/home/Testimonials";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <Stats />
      <MissionVision />
      <Testimonials />
    </div>
  );
}
