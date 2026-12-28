import {useEffect} from "react";
import Lenis from "lenis";
import "@/App.css";
import {Footer, Nav} from "@/components/Chrome";
import {Hero} from "@/components/Hero";
import {Marquee} from "@/components/Marquee";
import {Story} from "@/components/Story";
import {Celebrations} from "@/components/Celebrations";
import {Faq} from "@/components/Faq";
import {RsvpSection} from "@/components/RsvpSection";
import {isInvited} from "@/lib/invite";

function useSmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      // Leave scrolling to the browser while a pop-up has the page locked.
      prevent: () => document.body.hasAttribute("data-scroll-locked"),
    });
    let id;
    const raf = (t) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a) return;
      e.preventDefault();
      lenis.scrollTo(a.getAttribute("href"), { offset: -20 });
    };
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(id);
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, []);
}

function App() {
  useSmoothScroll();
  return (
    <div className="paper">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Story />
        {isInvited && (
          <>
            <Celebrations />
            <Faq />
            <RsvpSection />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
