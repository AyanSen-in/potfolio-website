import { SectionHeading } from '../components/SectionHeading';
import { explorationTopics, profileData } from '../data/profile';

export function Education() {
  const { education } = profileData;

  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <SectionHeading
          eyebrow="04 / Education & Learning"
          title="Academic track & current exploration"
          subtitle="Separating formal undergraduate study in physics from active self-directed topics in software and AI."
          titleId="education-heading"
        />

        <div className="edu-explore-grid">
          <div>
            <article className="edu-card" aria-label="Academic background">
              <p className="edu-period">{education.period}</p>
              <h3 className="edu-programme">{education.programme}</h3>
              <p className="edu-format">{education.format}</p>
              <div className="edu-meta">
                <span className="pill">{education.stage}</span>
                <span className="pill">{education.location}</span>
              </div>
              <p className="edu-notes">{education.notes}</p>
            </article>
          </div>

          <div>
            <p className="eyebrow explore-heading">
              Currently Exploring
            </p>
            <ul className="explore-list" aria-label="Topics currently being explored">
              {explorationTopics.map((topic) => (
                <li key={topic.title} className="explore-item">
                  <div className="explore-item-top">
                    <span className="explore-item-title">{topic.title}</span>
                    <span
                      className={`status-badge ${
                        topic.stage === 'Building'
                          ? 'status-badge--practical'
                          : 'status-badge--learning'
                      }`}
                    >
                      {topic.stage}
                    </span>
                  </div>
                  <p className="explore-item-note">{topic.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
