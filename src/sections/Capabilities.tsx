import { SectionHeading } from '../components/SectionHeading';
import { skillCategories } from '../data/skills';

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="section"
      aria-labelledby="capabilities-heading"
    >
      <div className="container">
        <SectionHeading
          eyebrow="02 / Capabilities"
          title="Technologies and tools in practice"
          subtitle="Grouped honestly by practical project usage versus active learning and exploration—without synthetic proficiency percentages."
          titleId="capabilities-heading"
          aside={
            <div className="capabilities-legend" aria-label="Experience legend">
              <span className="status-badge status-badge--practical">
                Practical / Experimented
              </span>
              <span className="status-badge status-badge--learning">
                Learning / Exploring
              </span>
            </div>
          }
        />

        <div className="capabilities-grid">
          {skillCategories.map((category) => (
            <article key={category.id} className="capability-group">
              <header className="capability-group-head">
                <h3 className="capability-group-title">{category.title}</h3>
                <p className="capability-group-desc">{category.description}</p>
              </header>

              <ul className="skill-list">
                {category.items.map((skill) => (
                  <li key={skill.name} className="skill-row">
                    <div className="skill-row-top">
                      <span className="skill-name">{skill.name}</span>
                      <span
                        className={`status-badge ${
                          skill.isPractical
                            ? 'status-badge--practical'
                            : 'status-badge--learning'
                        }`}
                      >
                        {skill.level}
                      </span>
                    </div>
                    <p className="skill-context">{skill.context}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
