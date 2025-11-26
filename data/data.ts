export const sections = [
  {
    title: "title1",
    description: "This is the first section.",
    image: "/sec01.png",
    text: "Sample text for section 1.Sample text for section 1.Sample text for section 1.",
  },
  {
    title: "title2",
    description: "This is the second section.",
    image: "/sec02.png",
    text: "Sample text for section 2.Sample text for section 2.Sample text for section 2.",
  },
  {
    title: "title3",
    description: "This is the third section.",
    image: "/sec03.png",
    text: "Sample text for section 3. Sample text for section 3. Sample text for section 3.",
  },
  {
    title: "title4",
    description: "This is the fourth section.",
    image: "/sec04.jpeg",
    text: "Sample text for section 4. Sample text for section 4. Sample text for section 4. ",
  },
  {
    title: "title5",
    description: "This is the fifth section.",
    image: "/sec05.jpeg",
    text: "Sample text for section 5. Sample text for section 5. Sample text for section 5.",
  },
];

export type Section = (typeof sections)[number];
