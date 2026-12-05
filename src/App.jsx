import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Features from "./components/Features.jsx";
import Pet from "./components/Pet.jsx";
import Roadmap from "./components/Roadmap.jsx";
import Pricing from "./components/Pricing.jsx";
import Faq from "./components/Faq.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div className="min-h-dvh bg-ink text-text">
      <a
        href="#how"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-[13px] focus:text-[#0b1411]"
      >
        К основному содержимому
      </a>
      <Header />
      <main>
        <Hero />
        <Features />
        <Pet />
        <Roadmap />
        <Pricing />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
