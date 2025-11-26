"use client";
import TextScale from "@/components/TextScale";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import ReactLenis, { type LenisRef } from "lenis/react";
import { useEffect } from "react";
import FlowingSecton from "@/components/FlowingSection";
gsap.registerPlugin(ScrollTrigger);
export default function Home() {
  const lenisRef = useRef<LenisRef | null>(null);

  useEffect(() => {
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }

    gsap.ticker.add(update);

    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  useGSAP(() => {
    if (lenisRef.current?.lenis) {
      ScrollTrigger.scrollerProxy(document.body, {
        scrollTop(value) {
          if (lenisRef.current?.lenis) {
            if (arguments.length && value !== undefined) {
              lenisRef.current.lenis.scrollTo(value, { immediate: true });
            }
            return lenisRef.current.lenis.scroll;
          }
          return 0;
        },
      });

      lenisRef.current.lenis.on("scroll", ScrollTrigger.update);
      ScrollTrigger.refresh();
    }
  });
  return (
    <>
      {/* <ReactLenis root options={{ autoRaf: false }} ref={lenisRef}> */}
      <FlowingSecton />
      {/* </ReactLenis> */}
    </>
  );
}
