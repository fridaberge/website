import HobbyLayout from "../HobbyLayout";

const base = import.meta.env.BASE_URL;
const imageFolder = `${base}images/hobbies/crochet/`;

const sections = [
  {
    id: "plants",
    title: "Plants",
    description:
      "The plant projects started with a DIY christmas present from a friend. Eventually, all my friends had plants in their room.",
    images: [
      { file: "plant1.png", alt: "Crochet plant 1" },
      { file: "plant2.png", alt: "Crochet plant 2" },
      { file: "plant3.png", alt: "Crochet plant 3" },
      { file: "plant4.png", alt: "Crochet plant 4" },
      { file: "plant5.png", alt: "Crochet plant 5" },
    ],
  },
  {
    id: "tops",
    title: "Tops",
    description: "Summertops where the reason I started crocheting. I perfer those with holes or cropped beacause its quicker hihi.",
    images: [
      {
        file: "halter.png",
        alt: "Crochet halter top",
        zoom: 1.65,
        position: "44% 90%",
      },
      { file: "sunflowertop.png", alt: "Crochet sunflower top" },
      {
        file: "top.png",
        alt: "Crochet top",
        zoom: 1.65,
        position: "38% 82%",
      },
    ],
  },
  {
    id: "beanies",
    title: "Head Pieces",
    description:
      "Beanies are the best things to crochet! Theyre so quick and easy to make during a flight or while watching TV.",
    images: [
      { file: "beanie.png", alt: "Crochet beanie" },
      { file: "stripedbeanie.png", alt: "Striped crochet beanie" },
      { file: "jamica.png", alt: "Crochet project Jamica" },
      { file: "headpiece.png", alt: "Crochet headpiece" },
      {
        file: "stripedbeanie2.png",
        alt: "Crochet beanie on a mountain trip",
      },
    ],
  },
  {
    id: "food",
    title: "Food",
    description: "Making food with faces became my obsession after I bought a book with recipies (pun intended).",
    images: [
      { file: "cutefood.png", alt: "Small crochet food creations" },
      { file: "avokado.png", alt: "Avokado" },
      { file: "avokadotoast.png", alt: "Avokadotoast" },
      { file: "egg.png", alt: "Egg" },
      { file: "sushi.png", alt: "Sushi" },
    ],
  },
  {
    id: "bags",
    title: "Bags",
    description: "Also quick and easy! To bring your essentials <3",
    images: [
      { file: "smallbags.png", alt: "Small crochet bags" },
      { file: "bag.png", alt: "Yellow Bag" },
      { file: "linnbag.png", alt: "White Bag" },
    ],
  },
  {
    id: "christmas-projects",
    title: "Christmas",
    description: "No better way to find the christmas spirit than crocheting!",
    images: [
      { file: "santa.png", alt: "Santa" },
      { file: "santabeanie.png", alt: "Santa Beanie" },
    ],
  },
];

export default function Crochet() {
  return (
    <div
      style={{
        width: "100%",
        minWidth: 0,
        textAlign: "center",
      }}
    >
      <HobbyLayout
        title="My crochet projects"
        description="It all started one December night. My exams ended early and I had to find a hobby to kill time between my skating practices."
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "48px",
            paddingBottom: "32px",
          }}
        >
          {sections.map((section) => (
            <section
              key={section.id}
              aria-labelledby={`${section.id}-heading`}
              style={{
                width: "100%",
                minWidth: 0,
              }}
            >
              <h2
                id={`${section.id}-heading`}
                style={{
                  margin: "0 0 8px",
                  fontSize: "2rem",
                  fontWeight: 600,
                }}
              >
                {section.title}
              </h2>

              <p
                style={{
                  maxWidth: "650px",
                  margin: "0 auto 20px",
                  lineHeight: 1.5,
                }}
              >
                {section.description}
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: "20px",
                }}
              >
                {section.images.map((image) => (
                  <div
                    key={image.file}
                    style={{
                      width: "260px",
                      maxWidth: "100%",
                      aspectRatio: "1 / 1",
                      flexShrink: 0,
                      overflow: "hidden",
                      borderRadius: "16px",
                    }}
                  >
                    <img
                      src={`${imageFolder}${image.file}`}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                      style={{
                        display: "block",
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "center",
                        transform: `scale(${image.zoom ?? 1})`,
                        transformOrigin: image.position ?? "center",
                      }}
                    />
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </HobbyLayout>
    </div>
  );
}