import { ArrowUpRight } from 'lucide-react';
import { profileData } from '../data/profile';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner">
          <p>
            © {CURRENT_YEAR} {profileData.name}. Built with React &amp; TypeScript.
          </p>
          <div className="footer-links">
            <a href="#top">Back to top</a>
            {profileData.socials.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-external-link"
              >
                <span>{social.label}</span>
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
