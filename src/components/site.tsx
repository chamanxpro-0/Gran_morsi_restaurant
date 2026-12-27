"use client";

import { useState } from "react";
import SmoothScroll from "./smooth-scroll";
import Preloader from "./preloader";
import Cursor from "./cursor";
import Nav from "./nav";
import Hero from "./hero";
import Marquee from "./marquee";
import Story from "./story";
import FeaturedStage from "./featured-stage";
import MenuSection from "./menu-section";
import Aperitivo from "./aperitivo";
import MadeWithCare from "./made-with-care";
import Gallery from "./gallery";
import Atmosphere from "./atmosphere";
import Reserve from "./reserve";
import Visit from "./visit";
import Footer from "./footer";

export default function Site() {
  const [ready, setReady] = useState(false);

  return (
    <SmoothScroll>
      <Preloader onComplete={() => setReady(true)} />
      <Cursor />
      <div className="noise" aria-hidden />
      <Nav ready={ready} />
      <main>
        <Hero ready={ready} />
        <Marquee
          className="bg-tomato text-cream"
          separatorClassName="text-butter"
          items={[
            "Handcrafted pasta",
            "Brick-oven pizza",
            "Creative cocktails",
            "Shared plates",
            "Family style",
            "Tribeca NYC",
          ]}
        />
        <Story />
        <FeaturedStage />
        <MenuSection />
        <Aperitivo />
        <MadeWithCare />
        <Gallery />
        <Atmosphere />
        <Reserve />
        <Marquee
          className="bg-butter text-ink"
          separatorClassName="text-tomato"
          speed={1.15}
          items={[
            "Gran Morsi",
            "Tribeca",
            "22 Warren St",
            "Aperitivo hour",
            "Family style",
            "Come hungry",
          ]}
        />
        <Visit />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
