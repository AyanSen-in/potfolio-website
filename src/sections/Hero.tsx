import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { profileData } from '../data/profile';

export function Hero() {
  return (
    <section id="top" className="section section--hero" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-main">
            <p className="eyebrow">{profileData.roleLabel}</p>

            <h1 id="hero-heading" className="hero-title">
              {profileData.headlineLines.map((line) => (
                <span key={line} className="hero-title-line">
                  {line}
                </span>
              ))}
            </h1>

            <p className="hero-intro">{profileData.heroIntro}</p>

            <ul className="hero-tags" aria-label="Primary areas of interest">
              {profileData.heroCapabilities.map((label) => (
                <li key={label} className="pill">
                  {label}
                </li>
              ))}
            </ul>

            <div className="hero-actions">
              <a href="#projects" className="btn btn--primary">
                <span>View Projects</span>
                <ArrowDownRight size={15} aria-hidden="true" />
              </a>

              {profileData.socials.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ))}

              <a href="#contact" className="btn btn--ghost">
                Contact
              </a>
            </div>
          </div>

          <aside className="profile-panel" aria-label="Profile summary">
            <div className="profile-panel-header">
              <div className="profile-avatar" aria-hidden="true">
                {profileData.monogram}
              </div>
              <div>
                <p className="profile-name">{profileData.name}</p>
                <p className="profile-location">{profileData.location}</p>
              </div>
            </div>

            <p className="profile-panel-bio">{profileData.summaryPanelBio}</p>

            <dl className="profile-meta-list">
              {profileData.summaryMetadata.map((row) => (
                <div key={row.label} className="profile-meta-row">
                  <dt className="profile-meta-label">{row.label}</dt>
                  <dd className="profile-meta-value">
                    {row.href ? (
                      <a
                        href={row.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="profile-meta-link"
                      >
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        <div className="focus-strip" aria-label="Core building focus">
          <p className="eyebrow">{profileData.focusStripTitle}</p>
          <ul className="focus-strip-items">
            {profileData.focusStripItems.map((item) => (
              <li key={item} className="focus-strip-item">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
