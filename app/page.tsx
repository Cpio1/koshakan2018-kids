import { About } from "@/components/About";
import { Activities } from "@/components/Activities";
import { Contacts } from "@/components/Contacts";
import { Documents } from "@/components/Documents";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Groups } from "@/components/Groups";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Nutrition } from "@/components/Nutrition";
import { ParentsSection } from "@/components/ParentsSection";
import { SkipLink } from "@/components/SkipLink";

export default function Home() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="main" className="pt-[var(--header-h)]">
        <Hero />
        <About />
        <Groups />
        <Nutrition />
        <Activities />
        <ParentsSection />
        <Gallery />
        <Documents />
        <Contacts />
      </main>
      <Footer />
    </>
  );
}
