import "../styles/CTA.css";

function CTA() {
  return (
    <section className="cta">
      <div className="cta-container">
        <span className="cta-badge">✨ Your Story Starts Today</span>

        <h2>
          Every Great Journey
          <br />
          Begins With One Step.
        </h2>

        <p>
          Progress isn't about being perfect. It's about choosing to move
          forward, one step at a time. Wherever your journey begins, remember
          that every small effort has the power to become something remarkable.
        </p>

        <button className="cta-button">Write Your Next Chapter →</button>
      </div>
    </section>
  );
}

export default CTA;
