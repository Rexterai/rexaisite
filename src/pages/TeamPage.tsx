import { ExternalLink } from 'lucide-react';
import { SpotlightCard } from '../components/SpotlightCard';
import { TEAM_MEMBERS } from '../data/team';
import { usePageMeta } from '../hooks/usePageMeta';

export function TeamPage() {
  usePageMeta(
    'Team — rex.ai',
    'The People Behind rex.ai. Editable team directory ready for real member profiles.',
  );

  return (
    <div className="container team-section">
      <header className="page-header">
        <span className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Builders &amp; Dreamers
        </span>
        <h1 id="page-heading" tabIndex={-1} className="page-title">
          The People Behind rex.ai
        </h1>
        <p className="page-subtitle">
          A focused team directory designed to grow as real contributors join the journey.
        </p>
      </header>

      <div className="team-notice">
        Placeholder profiles are currently displayed. Real names, portraits, bios, and social URLs
        can be added anytime by editing <code>src/data/team.ts</code>.
      </div>

      <div className="team-grid">
        {TEAM_MEMBERS.map((member) => (
          <SpotlightCard key={member.id} as="article" className="team-card">
            <div className="team-avatar">
              {member.imageUrl ? (
                <img src={member.imageUrl} alt={`${member.name} profile portrait`} />
              ) : (
                <span aria-hidden="true">{member.initials}</span>
              )}
            </div>

            <h2 className="team-name">{member.name}</h2>
            <p className="team-role">{member.role}</p>
            <p className="team-bio">{member.bio}</p>

            <div className="team-socials" aria-label={`${member.name} social links`}>
              {member.socials.map((social) =>
                social.url ? (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill"
                  >
                    <span>{social.label}</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                ) : (
                  <span key={social.label} className="social-pill social-pill-pending">
                    {social.label} · Pending
                  </span>
                ),
              )}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
}
