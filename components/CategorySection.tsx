import type { Section } from "@/data/data";
import Image from "next/image";

export default function CategorySecton({ section }: { section: Section }) {
  return (
    <>
      <section
        data-snap-section
        className="relative flex justify-between overflow-hidden max-lg:flex-col max-lg:py-[2.5vw] lg:h-screen"
      >
        <div className="flex flex-col justify-between pt-[5vw] pb-[1vw] lg:w-[20vw] lg:left-1/2 pl-20 ">
          <h2 className="text-5xl font-bold">{section.title}</h2>
          <p className="pb-40">{section.description}</p>
        </div>
        <div className="relative  w-full lg:h-full">
          <div
            data-media
            className="relative aspect-[1.6] h-[50vw] w-full overflow-hidden lg:absolute lg:top-1/2 lg:left-1/2 lg:h-auto lg:w-[50vw] lg:-translate-x-1/2 lg:-translate-y-1/2"
          >
            <Image src={section.image} alt={section.title} fill sizes="75vw" className="object-cover" />
          </div>
        </div>
        <div className="h-full flex items-center pr-20">{section.text}</div>
      </section>
      <hr />
    </>
  );
}
