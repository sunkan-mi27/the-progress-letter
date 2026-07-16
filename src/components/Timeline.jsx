import "../styles/Timeline.css";
import { timeline } from "../data/content";

function Timeline() {
  return (
    <section className="timeline">
      <div className="timeline-header">
        <h2>Your Progress Timeline</h2>

        <p>
          Every milestone tells part of your story. Here's how your journey has
          unfolded.
        </p>
      </div>

      <div className="timeline-list">
        {timeline.map((item) => (
          <div className="timeline-item" key={item.date}>
            <div className="timeline-dot"></div>

            <div className="timeline-content">
              <span className="timeline-date">{item.date}</span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Timeline;
