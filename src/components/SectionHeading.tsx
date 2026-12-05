import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  titleId: string;
  aside?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  titleId,
  aside,
}: SectionHeadingProps) {
  return (
    <div className={`section-header${aside ? ' section-header--split' : ''}`}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={titleId} className="section-title">
          {title}
        </h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
      {aside && <div>{aside}</div>}
    </div>
  );
}
