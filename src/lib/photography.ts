export const photography = {
  hero: { src: "/images/students.jpg", alt: "A group collaborating around a laptop in a library", position: "center 48%" },
  expertise: { src: "/images/classroom.jpg", alt: "An instructor leading a learning session in a classroom", position: "center 55%" },
  technology: { src: "/images/collaboration.jpg", alt: "People using laptops together around a shared table", position: "center" },
  about: { src: "/images/strategy.jpg", alt: "A group discussing ideas and reviewing their work around a table", position: "center" },
} as const;

export const projectPhotography: Record<string, {src:string;alt:string;position:string}> = {
  nials: { src: "/images/planning.jpg", alt: "Hands reviewing a written plan beside laptops", position: "center" },
  "mash-magic": { src: "/images/workshop.jpg", alt: "Colleagues taking part in a collaborative workshop", position: "center" },
  "learners-edufill": { src: "/images/digital.jpg", alt: "People reviewing information together on a laptop", position: "center" },
};
