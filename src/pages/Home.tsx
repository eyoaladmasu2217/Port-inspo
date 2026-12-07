import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Hero } from "@/sections/Hero";
import { Work } from "@/sections/Work";
import { Values } from "@/sections/Values";
import { Community } from "@/sections/Community";
import { Writing } from "@/sections/Writing";
import { SmallTalk } from "@/sections/SmallTalk";
import { scrollToTarget } from "@/lib/scroll";

export function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    const t = window.setTimeout(() => {
      scrollToTarget(`#${id}`, { offset: -56, duration: 1.1 });
    }, 120);
    return () => window.clearTimeout(t);
  }, [hash]);

  return (
    <>
      <Hero />
      <Work />
      <Values />
      <Community />
      <Writing />
      <SmallTalk />
    </>
  );
}
