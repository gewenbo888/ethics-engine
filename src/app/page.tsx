import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Premise } from "@/components/Premise";
import { FrameworkLibrary } from "@/components/FrameworkLibrary";
import { ScenarioSimulator } from "@/components/ScenarioSimulator";
import { MultiPerspectiveMatrix } from "@/components/MultiPerspectiveMatrix";
import { TradeoffVisualizer } from "@/components/TradeoffVisualizer";
import { DecideModule } from "@/components/DecideModule";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <FrameworkLibrary />
        <ScenarioSimulator />
        <MultiPerspectiveMatrix />
        <TradeoffVisualizer />
        <DecideModule />
        <Premise />
      </main>
      <Footer />
    </>
  );
}
