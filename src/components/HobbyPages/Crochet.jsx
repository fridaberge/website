import HobbyLayout from "../HobbyLayout";

const base = import.meta.env.BASE_URL;
const imageFolder = `${base}images/hobbies/crochet/`;

const projects = [
  { file: "beanie.png", title: "Beanie" },
  { file: "cutefood.png", title: "Cute food" },
  { file: "dog.png", title: "Dog" },
  { file: "halter.png", title: "Halter top" },
  { file: "headpiece.png", title: "Headpiece" },
  { file: "jamica.png", title: "Jamica" },
  { file: "plant1.png", title: "Plant 1" },
  { file: "plant2.png", title: "Plant 2" },
  { file: "plant3.png", title: "Plant 3" },
  { file: "plant4.png", title: "Plant 4" },
  { file: "plant5.png", title: "Plant 5" },
  { file: "smallbags.png", title: "Small bags" },
  { file: "stripedbeanie.png", title: "Striped beanie" },
  { file: "stripedbeanie2.png", title: "Striped beanie 2" },
  { file: "sunflowertop.png", title: "Sunflower top" },
  { file: "top.png", title: "Top" },
];

export default function Crochet() {
  return (
    <HobbyLayout
      title="My crochet projects"
      description="Here is a collection of my crochet projects."
    >
      <section aria-label="Crochet projects">
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
            gap: "20px",
          }}
        >
          {projects.map((project) => (
            <article
              key={project.file}
              style={{
                minWidth: 0,
                padding: "16px",
                borderRadius: "20px",
                backgroundColor: "#E9DDF8",
              }}
            >
              <img
                src={`${imageFolder}${project.file}`}
                alt={`Crochet project: ${project.title}`}
                loading="lazy"
                decoding="async"
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "1 / 1",
                  objectFit: "cover",
                  objectPosition: "center",
                  borderRadius: "12px",
                  backgroundColor: "#F7F3FC",
                }}
              />

              <h2
                style={{
                  margin: "16px 0 0",
                  fontSize: "1.5rem",
                  fontWeight: 600,
                }}
              >
                {project.title}
              </h2>
            </article>
          ))}
        </div>
      </section>
    </HobbyLayout>
  );
}