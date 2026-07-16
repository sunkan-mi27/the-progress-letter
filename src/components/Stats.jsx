import "../styles/Stats.css";

function Stats() {
  return (
    <section className="stats">
      <div className="stats-header">
        <h2>Your Journey at a Glance</h2>
        <p>
          A snapshot of the progress you've made through consistency and
          dedication.
        </p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-icon">🏆</span>
          <h3>24</h3>
          <p>Projects Completed</p>
        </div>

        <div className="stat-card">
          <span className="stat-icon">🎯</span>
          <h3>91%</h3>
          <p>Goals Achieved</p>
        </div>

        <div className="stat-card">
          <span className="stat-icon">📚</span>
          <h3>312</h3>
          <p>Learning Hours</p>
        </div>

        <div className="stat-card">
          <span className="stat-icon">🔥</span>
          <h3>98</h3>
          <p>Consistency Score</p>
        </div>
      </div>
    </section>
  );
}

export default Stats;
