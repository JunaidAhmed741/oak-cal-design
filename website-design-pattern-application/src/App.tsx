import { Header } from "./components/Header";
import { Hero, Marquee } from "./components/Hero";
import { WhatWeDo } from "./components/WhatWeDo";
import { HowWeWork } from "./components/HowWeWork";
import { Outcomes } from "./components/Outcomes";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-ink font-sans">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <WhatWeDo />
        <HowWeWork />
        <Outcomes />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
