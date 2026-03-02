import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import MusicPlayer from "@/components/MusicPlayer";
import AgeCounter from "@/components/AgeCounter";
import MidnightSurprise from "@/components/MidnightSurprise";

export default function Home() {
  return (
    <main>
      <MidnightSurprise>
        <Hero />
        <AgeCounter />
        <Gallery />
        <MusicPlayer />
      </MidnightSurprise>
    </main>
  );
}
