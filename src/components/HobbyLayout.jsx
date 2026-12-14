const base = import.meta.env.BASE_URL;

export default function HobbyLayout({
  title = "My hobbies",
  description = "",
  children = null,
}) {
  return (
    <div className="boxes">
      <section className="hobbies-box" aria-labelledby="hobby-page-title">
        <a
          href={`${base}#/`}
          style={{
            alignSelf: "flex-start",
            color: "#583B78",
            textUnderlineOffset: "4px",
            marginBottom: "24px",
          }}
        >
          ← Back to home
        </a>

        <h1 id="hobby-page-title">{title}</h1>

        {description && (
          <p style={{ marginTop: "12px" }}>
            {description}
          </p>
        )}
      </section>

      {children}
    </div>
  );
}