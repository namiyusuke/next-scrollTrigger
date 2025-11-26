import { sections } from "@/data/data";
import { Fragment } from "react";
import CategorySecton from "./CategorySection";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
gsap.registerPlugin(ScrollTrigger);
export default function FlowingSecton() {
  const mainRef = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width:1024px)", () => {
        if (!mainRef.current) {
          return;
        }
        const sections = Array.from(mainRef.current.querySelectorAll("[data-snap-section]"));
        const medias = Array.from(mainRef.current.querySelectorAll("[data-media]"));

        medias.forEach((media, index) => {
          const isLast = index === medias.length - 1;

          gsap.set(media, {
            // force3D: true,
            // willChange: "transform",
          });

          gsap.fromTo(
            media,
            { y: "-100lvh" },
            {
              y: isLast ? "0vh" : "100lvh",
              ease: "none",
              force3D: true,
              scrollTrigger: {
                trigger: sections[index],
                start: "top bottom",
                end: isLast ? "bottom bottom" : "bottom top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          );
        });

        ScrollTrigger.create({
          trigger: mainRef.current,
          start: "top top",
          end: "bottom bottom",
          snap: {
            snapTo: (progress: number) => {
              const totalSections = sections.length;
              const sectionProgress = progress * (totalSections - 1);
              const progressInSection = sectionProgress % 1;

              if (progressInSection >= 0.3 && progressInSection <= 0.7) {
                return progress;
              }
              const closeSection = Math.round(sectionProgress);
              return closeSection / (totalSections - 1);
            },
            duration: { min: 0.4, max: 0.8 },
            delay: 0.1,
            ease: "power2.inOut",
          },
        });
      });
    },
    { scope: mainRef }
  );
  return (
    <main ref={mainRef}>
      {sections.map((section, index) => (
        <Fragment key={index}>
          <CategorySecton section={section} />
        </Fragment>
      ))}
    </main>
  );
}
