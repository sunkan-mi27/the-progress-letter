import "../styles/Reflection.css";

function Reflection() {
  const reflections = [
    {
      emoji: "🌱",
      title: "Consistency",
      text: "Small actions repeated over time often create the biggest transformations.",
    },
    {
      emoji: "🧠",
      title: "Learning",
      text: "Every obstacle became an opportunity to improve, adapt, and grow stronger.",
    },
    {
      emoji: "🚀",
      title: "Looking Forward",
      text: "The journey isn't ending here. Every milestone is simply the foundation for the next chapter.",
    },
  ];

  return (
    <section className="reflection">
      <div className="reflection-container">
        <span className="reflection-badge">✨ Lessons Along the Way</span>

        <h2>
          Growth Was Never About
          <br />
          Perfection.
        </h2>

        <p className="reflection-intro">
          Looking back, the biggest milestones were not measured by numbers
          alone. Every challenge, every setback, and every small victory became
          part of a journey that shaped confidence, resilience, and purpose.
        </p>

        <div className="reflection-grid">
          {reflections.map((item) => (
            <article className="reflection-card" key={item.title}>
              <div className="reflection-icon">{item.emoji}</div>

              <h3>{item.title}</h3>

              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <blockquote className="reflection-quote">
          "The best progress is the kind that quietly changes who you become."
        </blockquote>
      </div>
    </section>
  );
}

export default Reflection;
