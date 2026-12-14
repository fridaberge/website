import HobbyLayout from "../HobbyLayout";

const base = import.meta.env.BASE_URL;
const imageFolder = `${base}images/hobbies/crochet/`;

const sections = [
    {
    id: "plants",
    title: "Plants",
    description:
        "A little collection of crochet plants — no watering needed!",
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
    description: "Handmade tops in different colours and styles.",
    images: [
        { file: "halter.png", alt: "Crochet halter top" },
        { file: "sunflowertop.png", alt: "Crochet sunflower top" },
        { file: "top.png", alt: "Crochet top" },
    ],
    },
    {
    id: "beanies",
    title: "Head Pieces",
    description:
        "Cosy crochet beanies for colder days and outdoor adventures.",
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
    description: "Little crochet treats, do not eat!",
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
    description:
        "To bring your essentials <3",
    images: [
        { file: "smallbags.png", alt: "Small crochet bags" },
        { file: "bag.png", alt: "Yellow Bag" },
        { file: "linnbag.png", alt: "White Bag" },
    ],
    },
    {
    id: "christmas-projects",
    title: "Christmas",
    description:
        "To make the hollidays festive",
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
        description="A collection of things I have made, one stitch at a time."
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
                    <img
                    key={image.file}
                    src={`${imageFolder}${image.file}`}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                    style={{
                        display: "block",
                        width: "260px",
                        maxWidth: "100%",
                        aspectRatio: "1 / 1",
                        objectFit: "cover",
                        objectPosition: "center",
                        borderRadius: "16px",
                    }}
                    />
                ))}
                </div>
            </section>
            ))}
        </div>
        </HobbyLayout>
    </div>
    );
}