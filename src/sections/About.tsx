import { SectionHeading } from '../components/SectionHeading';
import { profileData } from '../data/profile';

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <SectionHeading
          eyebrow="01 / About"
          title={profileData.aboutTitle}
          titleId="about-heading"
        />

        <div className="about-grid">
          <div className="about-copy">
            {profileData.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <ol className="principles-list" aria-label="Working approach">
            {profileData.workflowPrinciples.map((item) => (
              <li key={item.step} className="principle-item">
                <span className="principle-step">{item.step}</span>
                <div>
                  <h3 className="principle-title">{item.title}</h3>
                  <p className="principle-detail">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
