import { ArrowUpRight, Mail } from 'lucide-react';
import { profileData } from '../data/profile';

export function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-panel">
          <div>
            <p className="eyebrow">05 / Contact</p>
            <h2 id="contact-heading" className="contact-heading">
              {profileData.contact.heading}
            </h2>
            <p className="contact-message">{profileData.contact.message}</p>
          </div>

          <div className="contact-links" aria-label="Public contact channels">
            {profileData.contact.email && (
              <a
                href={`mailto:${profileData.contact.email}`}
                className="contact-card-link"
              >
                <div>
                  <span className="contact-card-platform">Email</span>
                  <span className="contact-card-handle">
                    {profileData.contact.email}
                  </span>
                </div>
                <Mail size={16} aria-hidden="true" />
              </a>
            )}

            {profileData.socials.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card-link"
              >
                <div>
                  <span className="contact-card-platform">{social.label}</span>
                  <span className="contact-card-handle">{social.handle}</span>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
