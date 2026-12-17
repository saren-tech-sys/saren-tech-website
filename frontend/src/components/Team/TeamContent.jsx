import './TeamContent.css';

export default function TeamContent({ member }) {
  const { id, number, name, designation, description, skills, socialLinks } =
    member;

  return (
    <div key={id} className="team-content-block">
      <p className="team-content-eyebrow">
        MEMBER {number}
      </p>

      <h3 className="team-content-name">{name}</h3>
      <p className="team-content-designation">{designation}</p>
      <p className="team-content-description">{description}</p>

      <ul className="team-content-skills" aria-label="Technical skills">
        {skills.map((skill) => (
          <li key={skill} className="team-content-skill-tag">
            {skill}
          </li>
        ))}
      </ul>

      {socialLinks && socialLinks.length > 0 && (
        <div className="team-content-socials">
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="team-content-social-link"
            >
              {item.label} &#8599;
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
